import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {getEmployee} from '../../Redux/EmployeersSlice'
import {getRepairmans} from '../../Redux/RepairmansSlice'
import {getPriority} from "../../Redux/PrioritySlice"
import {getRepairType} from "../../Redux/RepairTypeSlice"
import './add.css'

function AddApplicationPage() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {repairmans} = useSelector((state) => state.repairmans)
    const {employee} = useSelector((state) => state.employee)
    const {equipment} = useSelector((state) => state.equipment)
    const {priority} = useSelector((state) => state.priority)
    const {repairtype} = useSelector((state) => state.repairtype)
    const {userData} = useSelector((state) => state.userData)

    async function addApplication(id_equipment, subbmitted_by, description, assigned_to, id_repair, id_priority) {
        try {
            const subbmission_date = new Date().toISOString().split('T')[0];
            console.log(subbmission_date)
            console.log(plannedDate)
            const planned_date = new Date(plannedDate).toISOString().split('T')[0] ;

            const result = await fetch("http://localhost:3000/addapplication", {
                method: "POST",
                body: JSON.stringify({id_equipment, subbmitted_by, subbmission_date, description, assigned_to, planned_date, id_repair, id_priority}),
                headers: {"Content-type": "application/json"}
            }) 
            const data = await result.json();
            console.log(data);
            if (!result.ok) {
                alert('Что-то пошло не так');
                return;
            }
            alert('Вы успешно добавили завление');
        } catch (error) {
            console.log(error)
        }
    }

    async function getEmp() {
        try {
            console.log("vedsgrsvb")
            const result = await fetch("http://localhost:3000/getemployeers")
            if (!result.ok) {
                console.log("не ок")
            }
            const data = await result.json()
            console.log(data)
            dispatch(getEmployee(data))
        } catch (error) {
            console.log(error)
        }
    }
    async function getRepm() {
        try {
            console.log("vedvb")
            const result = await fetch("http://localhost:3000/getrepairmans")
            if (!result.ok) {
                console.log("не ок")
            }
            const data = await result.json()
            console.log(data)
            dispatch(getRepairmans(data))
        } catch (error) {
            console.log(error)
        }
    }

    async function getPriority_() {
        try {
            console.log("vedsgrsvb")
            const result = await fetch("http://localhost:3000/getpriority")
            if (!result.ok) {
                console.log("не ок")
            }
            const data = await result.json()
            console.log(data)
            dispatch(getPriority(data))
        } catch (error) {
            console.log(error)
        }
    }
    async function getRepairType_() {
        try {
            console.log("vedsgrsvb")
            const result = await fetch("http://localhost:3000/getrepairtype")
            if (!result.ok) {
                console.log("не ок")
            }
            const data = await result.json()
            console.log(data)
            dispatch(getRepairType(data))
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getEmp();
        getRepm();
        getPriority_()
        getRepairType_()
    }, [])

    const [equipment_, setEquipment_] = useState(1);
    const [plannedDate, setPlannedDate] = useState();
    const [priority_, setPriority_] = useState(1);
    const [emp, setEmp] = useState(1);
    const [rep, setRep] = useState(1);
    const [rept, setRept] = useState(1);
    const [description, setDescription] = useState('');

    return (
        <div className="add">
            <div style={{borderBottom: "1px solid #33333320", width: "100%", paddingBottom: "25px"}}>
                <h1>Добавить заявление</h1>
                <p style={{color: '#44444497'}}>ПАО «Гидроавтоматика»</p>
            </div>
            <br/>

            {!userData || !userData.login ? <button onClick={() => navigate("/login")}>Войти в аккаунт</button> : <div>
                <div className="userInfo">
                    <h3>{userData.last_name || userData.rlast_name} {userData.name || userData.rname}</h3>
                    <p style={{color: '#444'}}>{userData.login}</p>
                </div>
                <button style={{marginRight: "10px"}} onClick={() => dispatch(logout())}>Выйти из аккаунта</button>
                <button onClick={() => navigate('/')}>Обратно</button>
            </div>}
            <br/><br/>

            <div className="addCont">
                <h2>Заполните поля</h2>
                <p>* Выберите оборудование</p>
                <select value={equipment_} onChange={(e) => setEquipment_(e.target.value)}>
                    {equipment.map((equip) => (
                        <option key={equip.id_equipment} value={equip.id_equipment}>{equip.inventory_number} - {equip.name}</option>
                    ))}
                </select>

                <p>* Выберите тип ремонта</p>
                <select value={rept} onChange={(e) => setRept(e.target.value)}>
                    {repairtype.map((rept) => (
                        <option value={rept.id_repair_type} key={rept.id_repair_type}>{rept.rvalue}</option>
                    ))}
                </select>

                <p>* Выберите заявителя</p>
                <select value={emp} onChange={(e) => setEmp(e.target.value)}>
                    {employee.map((emp) => (
                        <option value={emp.id_employeer} key={emp.id_employeer}>{emp.last_name} {emp.name}</option>
                    ))}
                </select>

                <p>* Выберите ответственного за ремонт</p>
                <select value={rep} onChange={(e) => setRep(e.target.value)}>
                    {repairmans.map((rep) => (
                        <option value={rep.id_repairman} key={rep.id_repairman}>{rep.rlast_name} {rep.rname}</option>
                    ))}
                </select>

                <p>* Выберите приоритет</p>
                <select value={priority_} onChange={(e) => setPriority_(e.target.value)}>
                    {priority.map((prior) => (
                        <option value={prior.id_priority} key={prior.id_priority}>{prior.pvalue}</option>
                    ))}
                </select>

                <p>* Выберите планируемую дату окончания ремонта</p>
                <input value={plannedDate} onChange={(e) => setPlannedDate(e.target.value)} type="date"/>

                <p>* Опишите причину поломки</p>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="6" cols="40" placeholder="Описание..."></textarea>
                <br/>

                <button onClick={() => addApplication(equipment_, emp, description, rep, rept, priority_)}>Добавить заявление</button>
            </div>
        </div>
    )
}

export default AddApplicationPage;