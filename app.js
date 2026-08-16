require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const handlebars = require("hbs");
require("./app_api/models/db");

const indexRouter = require("./app_server/routes/index");
const usersRouter = require("./app_server/routes/users");
const travelRouter = require("./app_server/routes/travel");
const aboutRouter = require("./app_server/routes/about");
const contactRouter = require("./app_server/routes/contact");
const mealsRouter = require("./app_server/routes/meals");
const newsRouter = require("./app_server/routes/news");
const roomsRouter = require("./app_server/routes/rooms");
const apiRouter = require("./app_api/routes/index");

const app = express();

// Wire in our authentication module
const passport = require("passport");
require("./app_api/config/passport");

// view engine setup
app.set("views", path.join(__dirname, "app_server", "views"));

// register handlebars partials
handlebars.registerPartials(__dirname + "/app_server/views/partials");
// register handlebars helper for checking equality
handlebars.registerHelper("ifEquals", function (arg1, arg2, options) {
    return arg1 == arg2 ? options.fn(this) : options.inverse(this);
});

// Middleware to set currentPath for use in templates
app.use((req, res, next) => {
    res.locals.currentPath = req.path; // e.g., "/about" or "/dashboard"
    next();
});

app.set("view engine", "hbs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(passport.initialize());

// enable CORS for api
app.use("/api", (req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:4200"); // Allow requests from your Angular app's origin in development mode
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    );
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    next();
});

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/travel", travelRouter);
app.use("/rooms", roomsRouter);
app.use("/meals", mealsRouter);
app.use("/news", newsRouter);
app.use("/about", aboutRouter);
app.use("/contact", contactRouter);
app.use("/api", apiRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
    next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
    if (err.name === "UnauthorizedError") {
        res.status(401).json({ message: err.name + ": " + err.message });
    }
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render("error");
});

module.exports = app;
