const Product = require("../models/product.model");
const paginate = require("../middlewares/pagination.middleware");
const generateSlug = require("../utils/slug-generator");

exports.getAllProducts = async (req, res) => {
  try {
    const myproducts = await Product.find({
      isActive: true,
      isDeleted: false,
    }).populate({
      path: "subCategory",
      match: {
        isDeleted: false,
        isActive: true,
      },
      populate: {
        path: "category",
        match: {
          isDeleted: false,
          isActive: true,
        },
      },
    });
    const filteredProducts = myproducts.filter(
      (product) => product.subCategory && product.subCategory.category,
    );
    res.status(200).json({
      message: "All products",
      data: filteredProducts,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getNewArrivals = async (req, res) => {
  try {
    const products = await Product.find({
      isNewArrival: true,
      isActive: true,
      isDeleted: false,
    }).populate({
      path: "subCategory",
      populate: { path: "category" },
    });

    res.status(200).json({ data: products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBestSellers = async (req, res) => {
  try {
    const products = await Product.find({
      isBestSeller: true,
      isActive: true,
      isDeleted: false,
    }).populate({
      path: "subCategory",
      populate: { path: "category" },
    });

    res.status(200).json({ data: products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.paginatedProducts = async (req, res) => {
  res.status(200).json(req.paginatedResult);
};

exports.addProduct = async (req, res) => {
  try {
    const { name, subCategory, description, price, stock } = req.body;
    const imgUrl = req.file.filename;
    const slug = generateSlug(name);
    const product = await Product.create({
      name,
      subCategory,
      description,
      price,
      stock,
      slug,
      imgUrl,
    });
    res.status(201).json({ message: "productAdded", data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProductBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug;
    const myProduct = await Product.findOne({ slug }).populate({
      path: "subCategory",
      match: {
        isDeleted: false,
        isActive: true,
      },
      populate: {
        path: "category",
        match: {
          isDeleted: false,
          isActive: true,
        },
      },
    });
    if (myProduct) {
      return res.status(200).json({
        message: "get product by slug",
        data: myProduct,
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.relatedProcuts = async (req, res) => {
  const slug = req.params.slug;
  const myProducts = await Product.find({ slug: { $ne: slug } });
  res.status(200).json({
    message: "related products by slug",
    data: myProducts,
  });
};

exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const {
      name,
      subCategory,
      description,
      price,
      stock,
      isActive,
      isNewArrival,
      isBestSeller,
    } = req.body;
    const updatedData = {
      name,
      subCategory,
      description,
      price,
      stock,
      isActive,
      isNewArrival,
      isBestSeller,
    };
    if (req.file) {
      updatedData.imgUrl = req.file.filename;
    }
    const product = await Product.findOneAndUpdate(
      { _id: productId },
      updatedData,
    );
    res.status(200).json({ message: "product updated", data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.activateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    product.isActive = !product.isActive;
    await product.save();
    return res.status(200).json({
      message: `Product ${product.isActive ? "activated" : "deactivated"} successfully`,
      data: product,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    await Product.findOneAndUpdate(
      { _id: productId },
      {
        isDeleted: true,
      },
    );
    res.status(200).json({ message: "product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
