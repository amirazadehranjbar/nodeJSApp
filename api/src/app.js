require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());



// routes
app.use("/",productRoutes);
app.use("/",categoryRoutes);
app.use("/" , userRoutes);



const PORT = process.env.PORT || 8500;

app.listen(PORT, () => console.log(`connected to port : ${PORT}`));

mongoose
  .connect(process.env.MONGO_URL)
  .then((res) => console.log("mongo db connected..."))
  .catch((err) => console.log(err));



