const FAQ = require("../models/faq.model");

exports.getAllFaq = async (req, res) => {
  try {
    const faqs = await FAQ.find({
      isActive: true,
      isDeleted: false,
    }).sort({ order: 1 });

    res.status(200).json({
      message: "All faqs",
      data: faqs,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addFaq = async (req, res) => {
  try {
    const { question, answer, order } = req.body;
    const faq = await FAQ.create({
      question,
      answer,
      order,
    });
    res.status(201).json({ message: "Faq Added", data: faq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFaq = async (req, res) => {
  try {
    const faqId = req.params.id;
    const { question, answer, order } = req.body;
    const faq = await FAQ.findOneAndUpdate(
      { _id: faqId },
      {
        question,
        answer,
        order,
      },
    );
    res.status(200).json({ message: "faq updated", data: faq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.activateFaq = async (req, res) => {
  try {
    const faqId = req.params.id;
    const faq = await FAQ.findById(faqId);
    if (!faq) {
      return res.status(404).json({ message: "faq not found" });
    }
    faq.isActive = !faq.isActive;
    await FAQ.save();
    return res.status(200).json({
      message: `FAQ ${faq.isActive ? "activated" : "deactivated"} successfully`,
      data: faq,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteFaq = async (req, res) => {
  try {
    const faqId = req.params.id;
    await FAQ.findOneAndUpdate(
      { _id: faqId },
      {
        isDeleted: true,
      },
    );
    res.status(200).json({ message: "Faq deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
