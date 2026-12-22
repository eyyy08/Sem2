const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comment");

const app = express();
const PORT = 3001;

const getAllBlog = async () => {
  const blogPost = await Blog.findById("6b21ef512cee7294eb411070").populate(
    "comments",
  );
  console.log(blogPost);
};

const saveNewBlogError = async () => {
  const newBlogWithError = new Blog({
    title: 123,
  });
  newBlogWithError
    .save()
    .then(() => console.log("Blog post saved!"))
    .catch((e) => console.log(e));
};

const findBlogWithError = async () => {
  try {
    const blogWithError = await Blog.findOne({ title: "Non-Existent Article" });
    console.log(blogWithError);
  } catch (err) {
    console.log(err);
  }
};

mongoose
  .connect(
    "mongodb+srv://enya26t_db_user:cyy0brbjhgR2BBWe@b19-enya.p6t4uoe.mongodb.net/mongoose-populate",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, async () => {
      getAllBlog();
      saveNewBlogError();
      findBlogWithError();
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
