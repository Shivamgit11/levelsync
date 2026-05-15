import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";

export const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    Authdata: localStorage?.getItem("_cengage_token_")
      ? jwtDecode(localStorage.getItem("_cengage_token_"))
      : "", 
    permissions: localStorage?.getItem("Apppermission")
      ? localStorage?.getItem("Apppermission").split(",")
      : [],
  },
  reducers: {
    AuthReducer: (state, action) => {
      state.Authdata = action.payload;
    },
    handleIsloggedinreducer: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    handlePermissions: (state, action) => {
      state.permissions = action.payload;
    },
  },
});

export const { AuthReducer, handleIsloggedinreducer, handlePermissions } =
  AuthSlice.actions;

export default AuthSlice.reducer;
