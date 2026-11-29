import { createSlice } from '@reduxjs/toolkit'

export const searchSlice = createSlice({
  name: 'counter',
  initialState:{
     searchValue: ""
  },
  reducers: {
       setSearchValue: (state, action) => {
      state.searchValue = action.payload;
    }
  }
})
export const { setSearchValue} = searchSlice.actions;

export default searchSlice.reducer;