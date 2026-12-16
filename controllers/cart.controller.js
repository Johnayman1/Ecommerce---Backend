const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user.id,
    }).populate(
      "items.product",
      "name price imgUrl stock isActive isDeleted slug",
    );

    res.status(200).json({
      message: "Cart retrieved successfully",
      data: cart || { items: [] },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (
      !productId ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        message: "Valid product ID and quantity are required",
      });
    }

    const product = await Product.findOne({
      _id: productId,
      isActive: true,
      isDeleted: false,
    });

    if (!product) {
      return res
        .status(404)
        .json({ message: "Product not found or unavailable" });
    }

    if (product.stock < Number(quantity)) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + Number(quantity);

      if (newQuantity > product.stock) {
        return res.status(400).json({
          message: "Requested quantity exceeds available stock",
        });
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        product: product._id,
        quantity: Number(quantity),
        price: product.price,
      });
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price imgUrl stock isActive isDeleted slug",
    );

    res.status(200).json({
      message: "Product added to cart",
      data: updatedCart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.syncGuestCart = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items)) {
      return res.status(400).json({ message: "Invalid cart items" });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      });
    }

    for (const guestItem of items) {
      const { productId, quantity, price } = guestItem;

      if (
        !productId ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 1 ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        continue;
      }

      const product = await Product.findOne({
        _id: productId,
        isActive: true,
        isDeleted: false,
      });

      if (!product) continue;

      const existingItem = cart.items.find(
        (item) => item.product.toString() === productId,
      );

      if (existingItem) {
        existingItem.quantity = Math.min(
          existingItem.quantity + Number(quantity),
          product.stock,
        );
      } else if (product.stock > 0) {
        cart.items.push({
          product: product._id,
          quantity: Math.min(Number(quantity), product.stock),
          price,
        });
      }
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price imgUrl stock isActive isDeleted slug",
    );

    res.status(200).json({
      message: "Guest cart synchronized successfully",
      data: updatedCart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const product = await Product.findById(productId);

    if (!product || !product.isActive || product.isDeleted) {
      return res.status(404).json({ message: "Product unavailable" });
    }

    if (Number(quantity) > product.stock) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    item.quantity = Number(quantity);
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price imgUrl stock isActive isDeleted slug",
    );

    res.status(200).json({
      message: "Quantity updated",
      data: updatedCart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acceptPriceChange = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const product = await Product.findOne({
      _id: productId,
      isActive: true,
      isDeleted: false,
    });

    if (!product) {
      return res.status(404).json({ message: "Product unavailable" });
    }

    item.price = product.price;
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price imgUrl stock isActive isDeleted slug",
    );

    res.status(200).json({
      message: "Product price updated",
      data: updatedCart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId,
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart",
      data: cart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
