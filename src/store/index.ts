import { configureStore } from "@reduxjs/toolkit";
import { createUserApi } from "./user/userApi";

export const store = configureStore({
  reducer: {
    [createUserApi.reducerPath]: createUserApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(createUserApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
