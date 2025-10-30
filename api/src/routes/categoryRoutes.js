const express = require('express');
const categoryModel = require("../models/categoriesModel");
const categoryRoutes = express.Router();

// region get categories
categoryRoutes.get("/category", async (req, res) => {

    try {
        const categories = await categoryModel.find();

        if (!categories || !categories.length) return res.status(404).send('No category found!');

        res.status(200).json(categories);

    } catch (e) {
        res.status(500).json(e);
    }
});
//endregion

// region add new category ADMIN
categoryRoutes.post("/admin/category", async (req, res) => {

    try {
        const {name, icon} = req.body;

        const category =new categoryModel({ name, icon });
        await category.save();
        return res.status(200).json(category);

    } catch (e) {
        return res.status(500).json(e.message || "error");
    }



})
// endregion




module.exports = categoryRoutes;