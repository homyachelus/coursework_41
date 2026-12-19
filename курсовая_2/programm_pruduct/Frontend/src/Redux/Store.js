import { configureStore } from "@reduxjs/toolkit"
import ApplicationSlice from './ApplicationSlice'
import EquipmentSlice from './EquipmentSlice'
import UserDataSlice from "./UserDataSlice"
import EmployeersSlice from './EmployeersSlice'
import RepairmansSlice from './RepairmansSlice'
import PrioritySlice from './PrioritySlice'
import RepairTypeSlice from './../Redux/RepairTypeSlice'

export const store = configureStore({
    reducer: {
        applications: ApplicationSlice,
        equipment: EquipmentSlice,
        userData: UserDataSlice,
        employee: EmployeersSlice,
        repairmans: RepairmansSlice,
        priority: PrioritySlice,
        repairtype: RepairTypeSlice
    }
})

store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem("applications", JSON.stringify(state.applications.applications))
    localStorage.setItem("equipment", JSON.stringify(state.equipment.equipment))
    localStorage.setItem("userData", JSON.stringify(state.userData.userData))
    localStorage.setItem("employee", JSON.stringify(state.employee.employee))
    localStorage.setItem("repairmans", JSON.stringify(state.repairmans.repairmans))
    localStorage.setItem("priority", JSON.stringify(state.priority.priority))
    localStorage.setItem("repairtype", JSON.stringify(state.repairtype.repairtype))
})