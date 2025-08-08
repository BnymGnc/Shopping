
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cart: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);
    },
  },
});

export const { addToCart } = productSlice.actions;
export default productSlice.reducer;
