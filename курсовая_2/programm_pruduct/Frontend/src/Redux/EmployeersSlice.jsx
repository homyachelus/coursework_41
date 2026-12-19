import { createSlice } from "@reduxjs/toolkit";

const savedEmployee = localStorage.getItem("employee");

const initialState = {
    employee: savedEmployee ? JSON.parse(savedEmployee) : []
}

const EmployeeSlice = createSlice({
    name: "employee",
    initialState,
    reducers: {
        getEmployee (state, action) {
            state.employee = action.payload
        }
    }
})

export default EmployeeSlice.reducer;
export const {getEmployee} = EmployeeSlice.actions;