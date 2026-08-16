const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
    const authHeader = req.header("authorization");

    if (authHeader === null) {
        return res.sendStatus(401);
    }

    let headers = authHeader.split(" ");
    if (headers.length < 1) {
        return res.sendStatus(501);
    }

    const token = authHeader.split(" ")[1];
    if (token === null) {
        return res.sendStatus(401);
    }

    const verified = jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, verified) => {
            if (err) {
                return res.sendStatus(401).json("Token Validation Error");
            }
            req.auth = verified;
        },
    );
    next();
}

const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

// POST: /register - register a new user
router.route("/register").post(authController.register);
// POST: /login - log into existing account
router.route("/login").post(authController.login);

// GET: /trips - lists all the trips
// POST: /trips - adds a new trip
router
    .route("/trips")
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// GET: /trips/:tripCode - lists a single trip
// PUT: /trips/:tripCode - updates a trip
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip);

module.exports = router;
