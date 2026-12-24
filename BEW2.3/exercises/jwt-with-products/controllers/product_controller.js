const Product = require("../models/Product")


exports.allProducts = async (req, res) => {
    res.json(await Product.find())
}

exports.getProductById = async (req, res) => {
  res.json(await Product.findById(req.params.id))
};

exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

exports.updateProduct = async (req, res) => {
  const productId = req.params.id;
  const product = await Product.findById(productId);

  const { name, description, price, category, inStock, imageUrl } = req.body;

  if (name !== undefined) product.name = name;
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;
  if (inStock !== undefined) product.inStock = inStock;
  if (imageUrl !== undefined) product.imageUrl = imageUrl;

  await product.save(); 
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  const productId = req.params.id;
  const deletedProduct = await Product.findByIdAndDelete(productId)
  const remainingProducts = await Product.find();
  const response = {
    message: "Product deleted successfully",
    deletedProduct: deletedProduct,
    remainingProducts: remainingProducts,
  };
  res.json(response);
};