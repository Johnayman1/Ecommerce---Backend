const TermsAndConditions = require("../models/terms-conditions.model");

exports.getAllTerms = async (req, res) => {
  try {
    const terms = await TermsAndConditions.findOne({
      isActive: true,
      isDeleted: false,
    });

    res.status(200).json({
      message: "All Terms and Conditions",
      data: terms,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addTerm = async (req, res) => {
  try {
    const { title, version, sections } = req.body;
    const term = await TermsAndConditions.create({
      title,
      version,
      sections,
    });
    res.status(201).json({ message: "Term Added", data: term });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTerm = async (req, res) => {
  try {
    const termId = req.params.id;
    const { title, version, sections } = req.body;
    const term = await TermsAndConditions.findOneAndUpdate(
      {
        _id: termId,
      },
      {
        title,
        version,
        sections,
      },
    );
    res.status(200).json({ message: "Term updated", data: term });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.activateTerm = async (req, res) => {
  try {
    const termId = req.params.id;
    const term = await TermsAndConditions.findById(termId);
    if (!term) {
      return res.status(404).json({ message: "term not found" });
    }
    term.isActive = !term.isActive;
    await term.save();
    return res.status(200).json({
      message: `Term ${term.isActive ? "activated" : "deactivated"} successfully`,
      data: term,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTerm = async (req, res) => {
  try {
    const termId = req.params.id;
    await TermsAndConditions.findOneAndUpdate(
      {
        _id: termId,
      },
      {
        isDeleted: true,
      },
    );
    res.status(200).json({ message: "Term deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
