import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = {
        userId: action.payload.userId,
        userName: action.payload.userName,
        bankId: action.payload.bankId,
        branchId: action.payload.branchId,
        photo: action.payload.photo
      };
    },
    logout: (state) => {
      state.user = null;
    }
  }
});
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
