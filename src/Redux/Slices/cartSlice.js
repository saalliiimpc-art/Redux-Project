import { createSlice } from "@reduxjs/toolkit";


const cartSlice=createSlice({
    name:"Cart",
    initialState:[],
    reducers:{
        AddToCart:(state,action)=>{
            const exstingProduct=state.find((item)=>{
                return item.id === action.payload.id
            })
            if(exstingProduct){
                exstingProduct.quantity += 1
            }else{
                state.push({
                    ...action.payload,
                    quantity:1
                })
            }
        },
    
        RemoveFromCart:(state,action)=>{
            return state.filter((item)=> item.id !== action.payload)
        },
        increaseQuantity:(state,action)=>{
            const product=state.find((item)=>{
               return item.id === action.payload
            })
            if(product){
                product.quantity += 1
            }
        },
        decreseQuantity:(state,action)=>{
            const productt=state.find((item)=>{
                return item.id === action.payload
            })
            if(productt){
                productt.quantity -= 1
            }

        }

        

        

    }
});
export default cartSlice.reducer;
export const{AddToCart,RemoveFromCart,increaseQuantity,decreseQuantity}=cartSlice.actions;