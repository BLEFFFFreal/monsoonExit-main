const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://posemeb466:user@cluster0.tvdfwb9.mongodb.net/BlogApp?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
