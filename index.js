const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db.config");
const app = express();
const port = process.env.PORT;

connectDB();

app.use(require("./middlewares/cors.middleware"));
app.use(express.json());
app.use("/files", express.static(path.join(__dirname, "uploads")));
app.use("/api/v1/products", require("./routes/product.route"));
app.use("/api/v1/cart", require("./routes/cart.route"));
app.use("/api/v1/users", require("./routes/user.route"));
app.use("/api/v1/auth", require("./routes/auth.route"));
app.use("/api/v1/category", require("./routes/category.route"));
app.use("/api/v1/sub-category", require("./routes/subCategory.route"));
app.use("/api/v1/orders", require("./routes/order.route"));
app.use("/api/v1/report", require("./routes/report.route"));
app.use("/api/v1/testimonials", require("./routes/testimonial.route"));
app.use("/api/v1/faq", require("./routes/faq.route"));
app.use("/api/v1/terms-conditions", require("./routes/terms-conditions.route"));

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => console.log("Server Started"));
