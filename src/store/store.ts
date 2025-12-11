import { configureStore, combineReducers } from "@reduxjs/toolkit";

import { handbookSlice } from "./handbook/slice";
import { upsertModalSlice } from "./upsertModal/slice";


const commonReducer = combineReducers({
  handbook: handbookSlice.reducer,
  upsertModal: upsertModalSlice.reducer,
})

export const store = configureStore({
  reducer: commonReducer
});

export type State = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;