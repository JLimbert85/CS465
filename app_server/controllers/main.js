const fs = require("fs");
const latest = JSON.parse(fs.readFileSync("./data/latest.json", "utf8"));

/* GET Homepage */
const index = (req, res) => {
    res.render("index", { title: "Travlr Getaways", latest });
};

module.exports = {
    index,
};
