const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({

    name:{
        type:String,
        required:[true , "Category name is required!"],
        unique:[true , "This category name already exists!"],
    },

    icon:{
        type:String,
        required:[true , "Category icon is required!"],
    },
});

const categoryModel = mongoose.model('Category', categorySchema);
module.exports = categoryModel;