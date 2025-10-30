const express = require("express");
const productModel = require("../models/productModel");
const productRoutes = express.Router();

// region get products
productRoutes.get("/products", async (req, res) => {
  try {
    const products = await productModel.find();

    if (!products) return res.status(400).json("not product found");

    return res.status(200).json(products);

  } catch (err) {
    return res.status(500).json(err.message || "error");
  }
});
// endregion

// region post product
productRoutes.post("/admin/products", async (req, res) => {

    try {
        const {name, price, description, images, categoryID, isOnSale} = req.body;

        const product = new productModel({name, price, description, images, categoryID, isOnSale});

        await product.save();

        return res.status(200).json(product);

    } catch (e) {
        return res.status(500).json(e.message || "error");
    }

})
// endregion



module.exports = productRoutes;
