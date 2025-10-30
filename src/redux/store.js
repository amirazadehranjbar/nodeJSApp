import {configureStore} from "@reduxjs/toolkit";
import productReducer from "./feature/productReducer.js";


const store = configureStore({
    reducer:{
        productReducer:productReducer,

    }
});

export default store;