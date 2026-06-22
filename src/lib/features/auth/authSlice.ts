import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

type AuthState = {
  user: AuthUser | null;
  isBootstrapping: boolean;
};

const initialState: AuthState = {
  user: null,
  isBootstrapping: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.isBootstrapping = false;
    },
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;