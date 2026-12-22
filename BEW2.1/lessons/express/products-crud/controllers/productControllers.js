let products = [
  { id: 101, name: "Wireless Mouse", price: 79.9, stock: 25 },
  { id: 102, name: "Mechanical Keyboard", price: 199, stock: 10 },
  { id: 103, name: "USB-C Hub", price: 59.5, stock: 0 },
];

exports.getAllProducts = (req, res) => {
  res.json(products);
};

exports.getProductById = (req, res) => {
  const productId = req.params.id;
  const product = products.find((p) => p.id == productId);
  res.json(product);
};

exports.addNewProduct = (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
  const productId = req.params.id; // Coming from your request url -> /:id
  const product = products.find((p) => p.id == productId); // Find the product that matches the ID and assigns that prodcut to a new variable
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  } // If no such product, return 404
  const { name, price, stock } = req.body; // destructuring what is inside the body

  // Replacing the value of whatever exists in the body
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;

  res.json(product);
};

exports.deleteProduct = (req, res) => {
  const productId = req.params.id; // coming from your request URL -> /:id
  const index = products.findIndex((p) => p.id == productId); // get the index of the product you are trying to find
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  } // if there is no such product, return 404
  const deletedProduct = products.splice(index, 1)[0]; // .splice modifies the existinf array, by replacing whatever is at the specified index
  // in this case, instead of replacing, it is removing 1 item starting from the index specified
  // you get the index from line 42
  // after you splice and delete it, use [0] to retain it, and pass it back as a new variable, see this at the start of line 47 -> ' const deletedProduct'
  res.json({
    message: "Product deleted",
    deletedProduct: deletedProduct,
    newProducts: products,
  }); // Output 3 items -> the message, the deleted prodcut that was retained as a variable in line 47, and also the new array of products after deletion
};
