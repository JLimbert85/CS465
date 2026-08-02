const express = require("express");
const router = express.Router();
const tripsController = require("../controllers/trips");

// define the route for getting all trips
router.route("/trips").get(tripsController.tripsList);

// define the route for getting a single trip by code
router.route("/trips/:tripCode").get(tripsController.tripsFindByCode);

module.exports = router;
