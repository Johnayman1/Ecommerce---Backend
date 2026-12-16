const Testimonial = require("../models/testimonial.model");

exports.addTestimonial = async (req, res) => {
  try {
    const { message, rate } = req.body;

    const testimonial = await Testimonial.create({
      user: req.user.id,
      message,
      rate,
    });

    res.status(201).json({
      message: "Testimonial submitted successfully",
      data: testimonial,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All testimonials",
      data: testimonials,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getApprovedTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isApproved: true })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Approved testimonials",
      data: testimonials,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleApproval = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    testimonial.isApproved = !testimonial.isApproved;
    await testimonial.save();

    res.status(200).json({
      message: "Testimonial visibility updated",
      data: testimonial,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);

    if (!testimonial) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    res.status(200).json({ message: "Testimonial deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};