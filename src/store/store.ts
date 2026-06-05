"use client";

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/features/cartSlice/cartSlice";
import countReducer from "@/features/countSlice/countSlice";
import { ecommerceApi } from "@/service/ecomerce";

export const makeStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      count: countReducer,
      [ecommerceApi.reducerPath]: ecommerceApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(ecommerceApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
