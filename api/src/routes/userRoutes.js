const express = require("express");
const userRoutes = express.Router();
const userModel = require("../models/userModel");

//region register user
userRoutes.post("/user/register", async (req, res) => {

    try {
        const {name, email, password} = req.body;

        const user = await userModel({name, email, password});

        user.save();

        return res.status(201).json(user);

    } catch (e) {
        return res.status(500).json(e.message || "Error");
    }


});
//endregion

//region add to cart
userRoutes.post("/user/add-to-cart", async (req, res) => {

    try {
        const {userID, productId, quantity} = req.body;

        const foundedUser = await userModel.findById(userID);

        if (!foundedUser) {
            return res.status(404).json("User not found");
        }

        const updatedUser = await foundedUser.addProductToCart(productId, quantity);

        return res.status(200).json(updatedUser);
    } catch (e) {
        return res.status(500).json(e.message || "Error");
    }


})
//endregion

module.exports = userRoutes;