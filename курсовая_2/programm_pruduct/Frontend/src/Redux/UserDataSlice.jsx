import { createSlice } from "@reduxjs/toolkit";

const savedUserData = localStorage.getItem("userData");

const initialState = {
    userData: savedUserData ? JSON.parse(savedUserData) : []
}

const UserDataSlice = createSlice({
    name: "userData",
    initialState,
    reducers: {
        getUserData (state, action) {
            state.userData = action.payload
        },
        logout (state) {
            state.userData = []
        }
    }
})

export default UserDataSlice.reducer;
export const {getUserData, logout} = UserDataSlice.actions;