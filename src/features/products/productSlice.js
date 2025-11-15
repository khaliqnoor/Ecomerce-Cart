import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",
  initialState: {
    list: [
      { id: 1, title: "iPhone 14", price: 1200 },
      { id: 2, title: "Galaxy S23", price: 950 },
      { id: 3, title: "MacBook Air", price: 1500 },
      { id: 4, title: "AirPods Pro", price: 300 },
    ],
    loading: false,
    error: null,
  },

  reducers: {
    addProduct: (state, action) => {
      state.list.push(action.payload);  
    },

    removeProduct: (state, action) => {
      const id = action.payload;
      state.list = state.list.filter(p => p.id !== id);
    },

    clearProducts: (state) => {
      state.list = [];
    },
  }
});

export const { addProduct, removeProduct, clearProducts } = productSlice.actions;
export default productSlice.reducer;
