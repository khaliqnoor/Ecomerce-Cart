import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],     
    totalQuantity: 0,
    totalPrice: 0,
  },

  reducers: {
    addCart: (state, action) => {
      const product = action.payload;  // {id, title, price, etc}
      const existing = state.items.find(item => item.id === product.id);

      if (existing) {
        existing.quantity++;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }

      state.totalQuantity++;
      state.totalPrice += product.price;
    },

    removeCart: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalPrice -= item.price * item.quantity;

  
      state.items = state.items.filter(item => item.id !== id);
      state.totalProducts = state.items.length;
    },

    resetCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    }
  }
});

export const { addCart, removeCart, resetCart } = cartSlice.actions;

export default cartSlice.reducer;
