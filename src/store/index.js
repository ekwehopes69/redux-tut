import { createStore } from "redux";

const reducerFn = (state = { counter: 0 }, action) => {
  return state;
};

const Store = createStore(reducerFn);
export default Store;
