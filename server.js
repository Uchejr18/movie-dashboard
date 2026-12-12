// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");


// Load environment variables
dotenv.config();

// Import Movie model
const Movie = require("./models/Movie");

// Create Express application
const app = express();

// Configure EJS as the view engine
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Connect application to MongoDB database
mongoose.connect("mongodb://127.0.0.1:27017/moviedb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Homepage route - display all stored movies
app.get("/", async (req, res) => {
    const movies = await Movie.find();
    res.render("index", { movies, totalMovies: movies.length });
});

app.get("/add", (req, res) => {
    res.render("add");
});

app.get("/edit/:id", async (req, res) => {

    const movie = await Movie.findById(req.params.id);

    res.render("edit", { movie });

});

// Create a new movie record
app.post("/add", async (req, res) => {

    const movie = new Movie({
        title: req.body.title,
        genre: req.body.genre,
        director: req.body.director,
        year: req.body.year,
        rating: req.body.rating,
        revenue: req.body.revenue,
        runtime: req.body.runtime
    });

    await movie.save();

    res.redirect("/");
});

// Delete a movie record
app.post("/delete/:id", async (req, res) => {

    await Movie.findByIdAndDelete(req.params.id);

    res.redirect("/");

});

// Update an existing movie record
app.post("/edit/:id", async (req, res) => {

    await Movie.findByIdAndUpdate(req.params.id, {

        title: req.body.title,
        genre: req.body.genre,
        director: req.body.director,
        year: req.body.year,
        rating: req.body.rating,
        revenue: req.body.revenue,
        runtime: req.body.runtime

    });

    res.redirect("/");

});

// Statistics page displaying charts
app.get("/stats", (req, res) => {

    res.render("stats");

});

// API route used by Chart.js to show movies grouped by genre
app.get("/api/movies/stats", async (req, res) => {

    const result = await Movie.aggregate([
        {
            $group: {
                _id: "$genre",
                count: { $sum: 1 }
            }
        }
    ]);

    res.json(result);

});

app.get("/api/movies", async (req, res) => {

    const movies = await Movie.find();

    res.json(movies);

});

// Start web server on port 3000
app.listen(3000, () => {
    console.log("Server running on port 3000");
});