import {useDispatch, useSelector} from 'react-redux';
import {setApplications} from '../../Redux/ApplicationSlice';
import { cloneElement, useEffect, useState } from 'react';
import {getEquipment} from "../../Redux/EquipmentSlice";
import { useNavigate } from 'react-router-dom';
import { logout } from '../../Redux/UserDataSlice';
import '../app/app.css';

function ApplicationPage() {

    const {applications} = useSelector((state) => state.applications)
    const {equipment} = useSelector((state) => state.equipment)

    async function getApplications() {
        try {
            const result = await fetch("http://localhost:3000/getapplication");
            const data = await result.json();
            console.log("data a:", data)
            dispatch(setApplications(data));
            console.log("applications:", applications)
        } catch (error) {
            console.log(error)
        }
        
    }
    async function getEquipments() {
        try {
            const result = await fetch("http://localhost:3000/getequipment");
            const data = await result.json();
            console.log("data e:", data);
            dispatch(getEquipment(data));
            console.log("equipments:", equipment)
        } catch (error) {
            console.log(error)
        }
    }

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {userData} = useSelector((state) => state.userData)

    async function changeStatus(status, id_application) {
        try {
            console.log("erber")
            await fetch("http://localhost:3000/updateapplicationstatus", {
                method: "PUT",
                body: JSON.stringify({status, id_application}),
                headers: {'Content-type': 'application/json'}
            });
            console.log("esvv")
            setTab(null);
            await getApplications()
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getApplications();
        getEquipments();
    }, [])


    const [tab, setTab] = useState('');
    const [svalue, setSValue] = useState('В рассмотрении')

    return (
        <div>
            <div style={{borderBottom: "1px solid #33333320", width: "100%", paddingBottom: "25px"}}>
                <h1>Заявления на ремонт оборудования</h1> 
                <p style={{color: '#44444497'}}>ПАО «Гидроавтоматика»</p>
            </div>
            <br/>

            {!userData || !userData.login ? <button onClick={() => navigate("/login")}>Войти в аккаунт</button> : <div>
                <div className="userInfo">
                    <h3>{userData.last_name || userData.rlast_name} {userData.name || userData.rname}</h3>
                    <p>{userData.login}</p>
                </div>
                <button style={{marginRight: "10px"}} onClick={() => dispatch(logout())}>Выйти из аккаунта</button>
                {userData.login.split("_")[0] == "admin" ? <button onClick={() => navigate('/addapl')}>Добавить заявление</button> : <div></div>}
            </div>}<br/><br/>

            {!Array.isArray(applications) ? <p>Загрузка</p> : 
            <div className='applications-list'>
                {applications.map((applicat, index) => (
                    <div className='applicCont' key={applicat.id_application}>
                        <h2>Заявление № {index + 1}</h2>
                        <div className='applicText'>
                            <p className="centerText">В ремонте типа "{applicat.rvalue}" нуждается</p>
                                {equipment.map((equip) => (
                                    equip.id_equipment == applicat.id_equipment ? 
                                        <b className="centerEquipment" key={equip.id_equipment}>ИНВ. № {equip.inventory_number} — {equip.name} модели {equip.model}</b> : <div></div>))}
                            <p className="centerText">Приоритет ремонта {applicat.pvalue}.</p>
                            
                            <br/>
                            <p>{applicat.subbmission_date.split("T")[0]} заявитель {applicat.last_name} {applicat.name} объявляет о причине поломки — <br/><span className="centerText" style={{color: "#0057b3"}}>"{applicat.description}"</span><br/></p>
                            <br/>
                            <p>Планируемая дата окончания ремонта {applicat.planned_date.split("T")[0]}, была согласована с ответственным за ремонт — {applicat.rlast_name} {applicat.rname}. </p>
                            <br/><br/>
                            <p>Текущий статус заявления или ремонта: 
                                {tab == applicat.id_application ? 
                                    <div>
                                        <select style={{width: '25%'}} value={svalue} onChange={(e) => setSValue(e.target.value)}>
                                            <option value="В рассмотрении">В рассмотрении</option>
                                            <option value="Принято">Принятно</option>
                                            <option value="Отказ">Отказ</option>
                                            <option value="В процессе">В процессе</option>
                                            <option value="Ремонт завершен">Ремонт завершен</option>
                                        </select>
                                        <button style={{marginLeft: "10px"}} onClick={() => changeStatus(svalue, applicat.id_application)}>Ок</button>
                                    </div>
                                : <b> {applicat.svalue} </b>}
                            {!userData || !userData.login ? <div></div> : <button onClick={() => setTab(tab == applicat.id_application ? null : applicat.id_application)}>Изменить</button>}
                            </p>
                        </div>
                    </div>
                ))}
            </div>}
        </div>
    )
}

export default ApplicationPage;