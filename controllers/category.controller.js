const Category = require("../models/category.model");
const generateSlug = require("../utils/slug-generator");

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      isActive: true,
      isDeleted: false,
    });

    res.status(200).json({
      message: "All categories",
      data: categories,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const slug = generateSlug(name);
    const category = await Category.create({
      name,
      slug,
    });

    res.status(201).json({ message: "Category Added", data: category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCategoryBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    const category = await Category.findOne({ slug });
    if (category) {
      return res.status(200).json({
        message: "get category by slug",
        data: category,
      });
    }
    res.status(404).json({ message: "Category not found" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const { name, isActive } = req.body;
    const category = await Category.findOneAndUpdate(
      { _id: categoryId },
      {
        name,
        isActive,
      },
    );
    res.status(200).json({ message: "category updated", data: category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.activateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    category.isActive = !category.isActive;
    await category.save();
    return res.status(200).json({
      message: `Category ${category.isActive ? "activated" : "deactivated"} successfully`,
      data: category,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    await Category.findOneAndUpdate(
      {
        _id: categoryId,
      },
      {
        isDeleted: true,
      },
    );
    res.status(200).json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
