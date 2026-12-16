const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minlength: [2, "Name must be at least 2 characters"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please enter a valid email address",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      validate: {
        validator: function (value) {
          return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(value);
        },
        message:
          "Password must contain uppercase, lowercase, number, and special character",
      },
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      match: [
        /^(\+20|0020|0)?1[0125][0-9]{8}$/,
        "Please enter a valid Egyptian phone number",
      ],
    },

    address: [
      {
        label: {
          type: String,
          minlength: 3,
          trim: true,
        },

        address: {
          type: String,
          minlength: 10,
          trim: true,
        },

        defaultAddress: {
          type: Boolean,
          default: false,
        },
      },
    ],

    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },

    cart: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cart",
      default : null
    },

    isDeleted : {
      type : Boolean,
      default : false
    }
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

userSchema.methods.isCorrectPassword = async function (inputPassword) {
  return await bcrypt.compare(inputPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
