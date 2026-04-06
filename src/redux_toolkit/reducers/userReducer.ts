import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../types/user";
import userThunkActions from "../AsynThunkActions/user";

const { fetchLoginStatus } = userThunkActions;
const initialState: { loggedIn: boolean; user: User | null } = {
  loggedIn: false,
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.loggedIn = true;
      state.user = action.payload;
    },
    logoutUser: (state) => {
      state.loggedIn = false;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchLoginStatus.rejected, (state) => {
      state.loggedIn = false;
      state.user = null;
    });
    builder.addCase(fetchLoginStatus.fulfilled, (state, action) => {
      state.loggedIn = true;
      state.user = action.payload.user;
    });
  },
});

const userReducer = userSlice.reducer;
const userActions = userSlice.actions;

export { userReducer, userActions };
