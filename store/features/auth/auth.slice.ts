import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, AuthUser } from "./auth.types";

const initialState: AuthState = {
  user: null,
  status: "initializing",
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setAuthenticatedUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.status = "authenticated";
    },

    clearAuth(state) {
      state.user = null;
      state.status = "unauthenticated";
    },

    setAuthInitializing(state) {
      state.user = null;
      state.status = "initializing";
    },
  },

  selectors: {
    selectAuthUser: (state) => state.user,

    selectAuthStatus: (state) => state.status,

    selectIsAuthenticated: (state) => state.status === "authenticated",

    selectIsAuthInitializing: (state) => state.status === "initializing",
  },
});

export const { setAuthenticatedUser, clearAuth, setAuthInitializing } =
  authSlice.actions;

export const {
  selectAuthUser,
  selectAuthStatus,
  selectIsAuthenticated,
  selectIsAuthInitializing,
} = authSlice.selectors;

export default authSlice.reducer;
