const mongoose = require("mongoose");
const {model} = require("mongoose");


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },

    cart: {
        items: [{
            products: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Products",
            },
            quantity: {
                type: Number,
                default: 0,
            }
        }]
    }


});

userSchema.methods.addProductToCart = async function (productId, quantity) {


    const foundedProductInCartIndex =await this.cart.items.products.findIndex(productId);

    console.log(foundedProductInCartIndex);


    // if (foundedProductInCartIndex === -1) {
    //     this.cart.items.products.push({products: productId, quantity: quantity});
    // }
    //
    // foundedProductInCart.quantity = foundedProductInCart.quantity + 1;
};

const UserModel = model('Users', userSchema);
module.exports = UserModel;