import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,

  reducers: {
    increment: (state) => {
      state.value += 1;
    },

    decrement: (state) => {
      state.value -= 1;
    },

    incrementbyfive: (state) => {
      state.value += 5;
    },

    incrementbyamount: (state, actions) => {
      state.value += actions.payload;
    },
  },
});

export const { increment, decrement, incrementbyfive, incrementbyamount } =
  counterSlice.actions;
export default counterSlice.reducer;
