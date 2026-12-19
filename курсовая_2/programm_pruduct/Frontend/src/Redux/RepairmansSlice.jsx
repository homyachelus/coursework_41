import { createSlice } from "@reduxjs/toolkit";

const savedRepairmans = localStorage.getItem("repairmans");

const initialState = {
    repairmans: savedRepairmans ? JSON.parse(savedRepairmans) : []
}

const RepairmansSlice = createSlice({
    name: "repairmans",
    initialState,
    reducers: {
        getRepairmans (state, action) {
            state.repairmans = action.payload
        }
    }
})

export default RepairmansSlice.reducer;
export const {getRepairmans} = RepairmansSlice.actions;