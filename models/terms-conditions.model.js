const mongoose = require("mongoose");

const termsAndConditionsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Terms & Conditions",
    },

    sections: [
      {
        heading: {
          type: String,
          required: true,
          trim: true,
        },

        content: {
          type: String,
          required: true,
          trim: true,
        },

        order: {
          type: Number,
          default: 0,
        },
      },
    ],

    version: {
      type: String,
      default: "1.0",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("TermsAndConditions", termsAndConditionsSchema);
