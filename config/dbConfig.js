const { error } = require("console");
const mongoose = require("mongoose");

const connectionString = process.env.connectionString;

mongoose
  .connect(connectionString)
  .then((res) => {
    console.log("Successfully connected to mongoDB");
  })
  .catch((error) => {
    console.log(error);
  });
