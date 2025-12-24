const express = require("express");
const app = express();
const cors = require("cors");
const DBConnection = require("../db/Database");
const router = require("../routes/Routes")

DBConnection();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

module.exports = app;