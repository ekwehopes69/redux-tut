// import { createStore } from "redux";

// const reducerFn = (state = { counter: 0 }, action) => {
//   // Synchronous Function
//   // We should not mutate the original state
//   // It would be nice learn how to clear a state or a store (make a clear function or button)

//   if (action.type === "INCREMENT") {
//     return { counter: state.counter + 1 };
//   }

//   if (action.type === "DECREMENT") {
//     return { counter: state.counter - 1 };
//   }

//   if (action.type === "ADD") {
//     return { counter: state.counter + action.payload };
//   }
//   return state;
// };

// const Store = createStore(reducerFn);
// export default Store;

import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { counter: 0 },
  reducers: {
    increment(state, action) {
      state.counter++;
    },
    decrement(state, action) {
      state.counter--;
    },
    addBy(state, action) {
      state.counter += action.payload;
    },
  },
});

const store = configureStore({
  reducer: counterSlice.reducer,
});

export default store;
export const actions = counterSlice.actions;
