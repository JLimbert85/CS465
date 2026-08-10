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

// POST: /trips - adds a new trip
const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
    });

    const q = await newTrip.save();

    if (!q) {
        // Databbase returned no data
        return res.status(404).json({ message: "Trip not added" });
    } else {
        // Return resulting trip list
        return res.status(201).json(q);
    }
};

// PUT: /trips/:tripCode - updates a trip
const tripsUpdateTrip = async (req, res) => {
    const q = await Model.findOneAndUpdate(
        { code: req.params.tripCode },
        {
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description,
        },
    ).exec();

    if (!q) {
        // Databbase returned no data
        return res.status(404).json({ message: "Trip not updated" });
    } else {
        // Return resulting trip list
        return res.status(201).json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
};
