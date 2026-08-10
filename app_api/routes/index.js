const express = require("express");
const router = express.Router();
const tripsController = require("../controllers/trips");

// GET: /trips - lists all the trips
// POST: /trips - adds a new trip
router
    .route("/trips")
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// GET: /trips/:tripCode - lists a single trip
// PUT: /trips/:tripCode - updates a trip
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);

module.exports = router;
