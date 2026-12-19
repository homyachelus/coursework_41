import { createSlice } from "@reduxjs/toolkit";

const savedPriority = localStorage.getItem("priority");

const initialState = {
    priority: savedPriority ? JSON.parse(savedPriority) : []
}

const PrioritySlice = createSlice({
    name: "priority",
    initialState,
    reducers: {
        getPriority (state, action) {
            state.priority = action.payload
        }
    }
})

export default PrioritySlice.reducer;
export const {getPriority} = PrioritySlice.actions;