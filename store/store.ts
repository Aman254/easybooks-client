import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./features/registration/registration.slice";
import authReducer from './features/auth/auth.slice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      registration: registrationReducer,
      auth: authReducer,
    },
    devTools: true,
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
