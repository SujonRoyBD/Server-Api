const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes import
const usersRouter = require("./routes/users");
const productsRouter = require("./routes/products");
const categoriesRouter = require("./routes/categories");

const loginRoute = require("./routes/login");
const singUpRoute = require("./routes/singUp");
const forgotPasswordRoute = require("./routes/forgot-password");

// Use routes with proper paths
app.use("/api/users", usersRouter);
app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/login", loginRoute); 
app.use("/api/singup", singUpRoute);
app.use("/api/forgot-password", forgotPasswordRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
