const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Cart = require("../models/cart.model");

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, name: user.name, role: user.role },
    process.env.SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const myUser = await User.findOne({ email }).populate({
      path : 'cart'
    });

    if (!myUser) {
      return res
        .status(400)
        .json({ error: "Email or password is not correct." });
    }

    const isCorrect = await myUser.isCorrectPassword(password);

    if (!isCorrect) {
      return res
        .status(400)
        .json({ error: "Email or password is not correct." });
    }

    const token = signToken(myUser);

    res.status(200).json({ meassage: "Access token", data: token });
  } catch (err) {
    return res.status(404).json({ error: "Login failed." });
  }
};

exports.signup = async (req, res) => {
  const session = await mongoose.startSession();
  try {
    const { name, email, password, phone, address } = req.body;
    let createdUser;
    await session.withTransaction(async () => {
      const [user] = await User.create(
        [
          {
            name,
            email,
            password,
            phone,
            address,
            role : "user",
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
      createdUser = user
    });

    const token = signToken(createdUser);
    const userData = createdUser.toObject();
    delete userData.password;
    res.status(201).json({ message: "User created", token: token });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
  await session.endSession();
};


// exports.logout = (req, res) => {
//   res.cookie("jwt", "", {
//     httpOnly: true,
//     expires: new Date(0),
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "lax",
//   });

//   return res.status(200).json({
//     message: "Logged out successfully",
//   });
// };

// exports.getMe = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select("-password");

//     if (!user) {
//       return res.status(404).json({
//         message: "User not found",
//       });
//     }

//     return res.status(200).json({
//       message: "User retrieved successfully",
//       data: user,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       message: err.message,
//     });
//   }
// };