const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
    const q = await Model.find({}) // No filter, returns all records
        .exec();

    if (!q) {
        // Databbase returned no data
        return res.status(404).json({ message: "No trips found" });
    } else {
        // Return resulting trip list
        return res.status(200).json(q);
    }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async (req, res) => {
    const q = await Model.find({
        code: req.params.tripCode,
    }) // Return single record
        .exec();

    if (!q) {
        // Databbase returned no data
        return res.status(404).json({ message: "No trips found" });
    } else {
        // Return resulting trip list
        return res.status(200).json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
};
