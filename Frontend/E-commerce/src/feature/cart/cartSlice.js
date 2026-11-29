import { createSlice } from "@reduxjs/toolkit";

export const cartSlice=createSlice({
    name:'cart',
    initialState:{
        cart:0
    },
    reducers:{
        setcartValue:(state,action)=>{
              state.cart=action.payload
        }
    }
})
export const {setcartValue}=cartSlice.actions;
export default cartSlice.reducer;
