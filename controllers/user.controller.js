const User = require("../models/user.model");
const Cart = require("../models/cart.model");
const mongoose = require("mongoose");

exports.getAllUsers = async (req, res) => {
  try {
    const myUsers = await User.find({ isDeleted: false });
    res.status(200).json({ message: "Users list", data: myUsers });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.createUser = (role) => {
  return async (req, res) => {
    const session = await mongoose.startSession();
    try {
      const { name, email, password, phone, address } = req.body;
      const [user] = await User.create(
        [
          {
            name,
            email,
            password,
            phone,
            address,
            role,
          },
        ],
        { session },
      );

      const [cart] = await Cart.create(
        [
          {
            user: user._id,
            items: [],
          },
        ],
        { session },
      );

      user.cart = cart._id;
      await user.save({ session });
      res.status(201).json({ message: "User created", data: user });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
    await session.endSession();
  };
};

exports.updateUser = async (req, res) => {
  const userId = req.params.id;
  const { name, phone, address } = req.body;
  const updatedUser = await User.findOneAndUpdate(userId, {
    name: name,
    phone: phone,
    address: address,
  });
  res.status(200).json({ message: "User updated", data: updatedUser });
};

exports.addAddress = async (req, res) => {
  try {
    const { label, address } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isFirstAddress = user.address.length === 0;
    user.address.push({
      label,
      address,
      defaultAddress: isFirstAddress,
    });

    await user.save();
    return res
      .status(201)
      .json({ message: "Address added successfully", data: user.address });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const result = await User.updateOne(
      {
        _id: req.user.id,
        "address._id": addressId,
      },
      {
        $pull: {
          address: { _id: addressId },
        },
      },
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Address not found" });
    }

    return res.status(200).json({ message: "Address deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.setDefaultAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const selectedAddress = user.address.id(addressId);
    if (!selectedAddress) {
      return res.status(404).json({ message: "Address not found" });
    }

    user.address.forEach((address) => {
      address.defaultAddress = false;
    });

    selectedAddress.defaultAddress = true;
    await user.save();
    return res.status(200).json({
      message: "Default address updated successfully",
      data: user.address,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  const userId = req.params.id;
  await User.findOneAndUpdate(userId, { isDeleted: true });
  res.status(200).json({ message: "User deleted" });
};
