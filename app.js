//External module
const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");

//local module
const { hostRouter } = require("./routers/hostRouter");
const { err } = require("./controllers/error");
const { storeRouter } = require("./routers/storeRouter");

const app = express();

//using ejs
app.set("view engine", "ejs");
app.set("views", "views");

//add url
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

app.use(storeRouter);
app.use("/host", hostRouter);
app.use(err);

//create server
const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("mongo connected");
    app.listen(PORT, () => {
      console.log(`your port is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err, "while mongo connecting face a error");
  });
