import { createSlice } from "@reduxjs/toolkit";

const savedRepairType = localStorage.getItem("repairtype");

const initialState = {
    repairtype: savedRepairType ? JSON.parse(savedRepairType) : []
}

const RepairTypeSlice = createSlice({
    name: "repairtype",
    initialState,
    reducers: {
        getRepairType (state, action) {
            state.repairtype = action.payload
        }
    }
})

export default RepairTypeSlice.reducer;
export const {getRepairType} = RepairTypeSlice.actions;