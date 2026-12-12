const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: String,
    genre: String,
    director: String,
    year: Number,
    rating: Number,
    revenue: Number,
    runtime: Number
});

module.exports = mongoose.model("Movie", movieSchema);