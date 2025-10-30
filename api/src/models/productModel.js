const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({

    name:{
        type:String,
        required:[true , "Product name is required!"],
        unique:[true , "This product name already exists!"],
    },

    price:{
        type:Number,
        required:[true , "Product price is required!"],
    },

    description:{
        type:String,
        required:[true , "Product description is required!"],
    },

    images:{
        type:[String],
        default:["https://www.freeiconspng.com/uploads/production-icon-19.png"],
    },

    categoryID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Category',
    },

    isOnSale:{
        type:Boolean,
        default:false,
    },

});

const productModel = mongoose.model('Products', productSchema);
module.exports = productModel;