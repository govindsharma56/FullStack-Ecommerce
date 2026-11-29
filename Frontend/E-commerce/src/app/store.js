import { configureStore } from '@reduxjs/toolkit'
import { searchSlice } from '../feature/search/searchSlice'
import { cartSlice } from '../feature/cart/cartSlice'

export const store = configureStore({
  reducer: {
    search:searchSlice.reducer,
    cart:cartSlice.reducer
  }
})