const express = require("express");
const mongoose = require("mongoose");

const courses_routes = require("./routes/courses_routes")
const instructors_routes = require("./routes/instructors_routes")

require("dotenv").config()

const app = express();
const PORT = 3001;

app.use(express.json())

app.use("/courses", courses_routes)
app.use("/instructors", instructors_routes)

mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));