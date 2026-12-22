const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://enya26t_db_user:cyy0brbjhgR2BBWe@b19-enya.p6t4uoe.mongodb.net/mongoose-blog",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const saveNewBlog = async () => {
  // Create a new blog post object
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    author: 'Test Author',
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });

  // Insert the article in our MongoDB database
  await article.save();
};

const getAllBlogs = async () => {
    const allArticles = await Blog.find({})
    console.log(allArticles)
}

// Find a single blog post
const getOneBlog = async () => {
  const firstArticle = await Blog.findOne({});
  console.log(firstArticle);
};

const getOneBlogById = async () => {
  const article = await Blog.findById('6b1a1632d9aa8d29990ca67c');
  console.log(article);
};

const updateBlogById = async () => {
    const article = await Blog.findById('6b1a41f67862dd88020699d3')
    article.title = 'The Most Awesome Post Ever!!'
    article.save()
    console.log(article)
}
updateBlogById()

const deleteBlog = async () => {
    const article = await Blog.findByIdAndDelete('6b1a1632d9aa8d29990ca67c')
    console.log(article)
}

const deleteManyBlog = async () => {
    const deleteBlogs = await Blog.deleteMany({title: 'Awesome Post!'})
    console.log(deleteBlogs)
}

const createErrorBlog = async () => {
    const errorBlog = new Blog({
        title: 'ABC123',
        slug: 'This-IsA-New-Post',
        author: 'Morgan Freeman'
    })
    await errorBlog.save()
    console.log(errorBlog)
}

// createErrorBlog()

saveNewBlog()
