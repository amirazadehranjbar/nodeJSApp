// src/redux/feature/productReducer.js
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

// region get all products
export const getProducts = createAsyncThunk(
    "getProducts",
    async (_, thunkAPI) => {
        try {
            const res = await axios.get("http://localhost:8000/products");

            return res.data;

        } catch (e) {
            return thunkAPI.rejectWithValue(e.message || "error");
        }
    }
);
// endregion

// region get categories
export const getCategories = createAsyncThunk(
    "getCategories",
    async (_, thunkAPI) => {
        try {
            const res = await axios.get("http://localhost:8000/category");

            return res.data;

        } catch (e) {
            return thunkAPI.rejectWithValue(e.message || "error");
        }
    }
);
// endregion

const initialState = {
    isLoading: false,
    isError: false,
    data: [],
    categories: [],
    filteredData: [], // filtered data by category
    selectedCategoryName: null,
    selectedCategoryID: null,
}

const productSlice = createSlice({
    name: "productReducer",
    initialState,
    extraReducers: builder => builder.

        // region get all products
        addCase(getProducts.pending, state => {
            state.isLoading = true;
            state.isError = false;
        })

        .addCase(getProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;

            state.data = action.payload;
        })

        .addCase(getProducts.rejected, state => {
            state.isLoading = false;
            state.isError = true;
        })
    // endregion

        // region get categories
        .addCase(getCategories.pending , state=>{
            state.isLoading=true;
            state.isError=false;
        })

        .addCase(getCategories.fulfilled , (state, action)=>{
            state.isLoading=false;
            state.isError=false;
            state.categories = action.payload;
        })

        .addCase(getCategories.rejected , state=>{
            state.isLoading=false;
            state.isError=true;
        }),
        // endregion


    reducers: {

        filterByCategory: (state, action) => {
            const categoryID = action.payload;

            // filter data base on categoryID
            state.filteredData = state.data.filter(
                (product) => product.categoryID === categoryID
            );
        },

        setSelectedCategory:(state , action)=>{
            const categoryID = action.payload;

            state.selectedCategoryID = categoryID;


            const foundCategory = state.categories.find(
                cat => cat._id === categoryID
            );

            state.selectedCategoryName = foundCategory ? foundCategory.name : null;

        }


    }

});

export const {filterByCategory,setSelectedCategory} = productSlice.actions;

export default productSlice.reducer;