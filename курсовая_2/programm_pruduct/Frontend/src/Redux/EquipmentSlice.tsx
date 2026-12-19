import {createSlice} from '@reduxjs/toolkit'

const savedEquipment = localStorage.getItem("equipment");

const initialState = {
    equipment: savedEquipment ? JSON.parse(savedEquipment) : []
}

const EquipmentSlice = createSlice({
    name: "equipment",
    initialState,
    reducers: {
        getEquipment (state, action) {
            state.equipment = action.payload
        }
    }
})

export default EquipmentSlice.reducer;
export const {getEquipment} = EquipmentSlice.actions