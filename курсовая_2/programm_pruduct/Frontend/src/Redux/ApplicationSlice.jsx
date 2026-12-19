import {createSlice} from "@reduxjs/toolkit";

const savedApplications = localStorage.getItem("applications");

const initialState = {
    applications: savedApplications ? JSON.parse(savedApplications) : []
}

const ApplicationSlice = createSlice({
    name: 'applications',
    initialState,
    reducers: {
        setApplications (state, action) {
            state.applications = action.payload;
        }
    }
})

export default ApplicationSlice.reducer;
export const {setApplications} = ApplicationSlice.actions;