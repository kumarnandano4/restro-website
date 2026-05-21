import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({

  name: "cart",

  initialState,

  reducers: {

    // ADD TO CART

  addToCart: (state, action) => {

      const existingItem = state.cartItems.find(
        (cartItem) =>
          Number(cartItem.id) === Number(action.payload.id)
      );
      

      // AGAR ITEM PEHLE SE HAI

      if (existingItem) {

        existingItem.quantity += 1;

      }

      // AGAR NAYA ITEM HAI

      else {

        state.cartItems.push({
          ...action.payload,
          quantity: 1,
        });

      }

    },

    // REMOVE ITEM

    removeFromCart: (state, action) => {

      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

    },

    // INCREASE QUANTITY

    increaseQuantity: (state, action) => {

      const item = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (item) {

        item.quantity += 1;

      }

    },

    // DECREASE QUANTITY

    decreaseQuantity: (state, action) => {

      const item = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {

        item.quantity -= 1;

      }

      // AGAR QUANTITY 1 HAI TO REMOVE

      else {

        state.cartItems = state.cartItems.filter(
          (item) => item.id !== action.payload
        );

      }

    },

  },

});

export const {

  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,

} = cartSlice.actions;

export default cartSlice.reducer;