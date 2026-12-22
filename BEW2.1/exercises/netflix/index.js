const express = require("express");
const mongoose = require("mongoose");

const showRoutes = require("./routes/shows_routes")

const app = express();
const PORT = 3001;

app.use("/shows", showRoutes)

mongoose
  .connect(
    "mongodb+srv://enya26t_db_user:cyy0brbjhgR2BBWe@b19-enya.p6t4uoe.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));
