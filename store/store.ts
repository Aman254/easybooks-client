import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./features/registration/registration.slice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      registration: registrationReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
