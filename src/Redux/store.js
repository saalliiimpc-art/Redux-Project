import { configureStore } from "@reduxjs/toolkit";


import cartReducer from "./Slices/cartSlice"

export const Store = configureStore({
    reducer:{
        Cart:cartReducer
    }
})