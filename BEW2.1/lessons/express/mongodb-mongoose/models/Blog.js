// The long way
// const mongoose = require('mongoose');
// const { Schema, model } = mongoose;

// The shorter way - 1 line
const { Schema, model } = require("mongoose");

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    lowercase: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
  author: {
    type: String,
    required: true,
  },
  content: String, // you can still just specify data type if you do no plan to use more advanced validation
  tags: [String],
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true, //immutable - cannot be changed
  },
  updatedAt: Date,
  comments: [
    {
      user: String,
      content: String,
      votes: Number,
    },
  ],
});

blogSchema.pre('save', function(){
    this.updatedAt = Date.now()
})

// Remember - Schema is just a ruleset, the one that actually interacts with you database is actually the model
const Blog = model("Blog", blogSchema);
module.exports = Blog;

// ---------------------------------------------------------------------------------

// Another way you can see these kind of codes
// const mongoose = require('mongoose')
// // Sometimes, people will write their codes like this
// const blogSchema = new mongoose.Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }]
// });

// // Take note that you should
// const Blog = mongoose.model('Blog', blogSchema)
// module.exports = Blog
