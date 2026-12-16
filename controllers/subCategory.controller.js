const SubCategory = require("../models/subCategory.model");

exports.getAllSubCategories = async (req, res) => {
  try {
    const subcategories = await SubCategory.find({
      isActive: true,
      isDeleted: false,
    }).populate({
      path: "category",
      match: {
        isDeleted: false,
        isActive: true,
      },
    });

    res.status(200).json({
      message: "All Sub Categories",
      data: subcategories,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addSubCategory = async (req, res) => {
  try {
    const { name, slug, category } = req.body;
    const subcategory = await SubCategory.create({
      name,
      slug,
      category,
    });
    res.status(201).json({ message: "SubCategory Added", data: subcategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSubCategoryBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    const subcategory = await SubCategory.findOne({ slug });
    if (subcategory) {
      return res.status(200).json({
        message: "get subcategory by slug",
        data: subcategory,
      });
    }
    res.status(404).json({ message: "subcategory not found" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSubCategory = async (req, res) => {
  try {
    const subcategoryId = req.params.id;
    const { name, slug } = req.body;
    const subcategory = await SubCategory.findOneAndUpdate(
      { _id: subcategoryId },
      {
        name,
        slug,
      },
    );
    res.status(200).json({ message: "subcategory updated", data: subcategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.activateSubCategory = async (req, res) => {
  try {
    const subcategoryId = req.params.id;
    const subcategory = await SubCategory.findById(subcategoryId);
    if (!subcategory) {
      return res.status(404).json({ message: "subcategory not found" });
    }
    subcategory.isActive = !subcategory.isActive;
    await subcategory.save();
    return res.status(200).json({
      message: `SubCategory ${subcategory.isActive ? "activated" : "deactivated"} successfully`,
      data: subcategory,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSubCategory = async (req, res) => {
  try {
    const subcategoryId = req.params.id;
    await SubCategory.findOneAndUpdate(subcategoryId, {
      isDeleted: true,
    });
    res.status(200).json({ message: "Subcategory deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
