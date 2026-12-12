const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Movie = require("./models/Movie");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


app.get("/", async (req, res) => {
    const movies = await Movie.find();
    res.render("index", { movies, totalMovies: movies.length });
});

app.get("/seed", async (req, res) => {

    const movie = new Movie({
        title: "Interstellar",
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        year: 2014,
        rating: 8.7,
        revenue: 701,
        runtime: 169
    });

    await movie.save();

    res.send("Movie Added");
});

app.get("/add", (req, res) => {
    res.render("add");
});

app.get("/edit/:id", async (req, res) => {

    const movie = await Movie.findById(req.params.id);

    res.render("edit", { movie });

});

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

app.post("/delete/:id", async (req, res) => {

    await Movie.findByIdAndDelete(req.params.id);

    res.redirect("/");

});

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

app.get("/stats", (req, res) => {

    res.render("stats");

});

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



app.listen(3000, () => {
    console.log("Server running on port 3000");
});