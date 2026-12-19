import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {getUserData} from "../../Redux/UserDataSlice"
import './login.css'

function LoginPage() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    async function login(login, password) {
        const result = await fetch("http://localhost:3000/login", {
            method: "POST",
            body: JSON.stringify({login, password}),
            headers: {'Content-type': 'application/json'}
        })
        if (!result.ok) {
            alert("Перепроверьте данные")
            return;
        }
        const data = await result.json();
        console.log(data)
        console.log(data[0])
        dispatch(getUserData(data[0]))
        alert("Вы успешно вошли в аккаунт")
        navigate("/")
    }

    const [login_, setLogin] = useState('');
    const [password_, setPass] = useState('');

    return (
        <div className="loginCont">
            <div style={{borderBottom: "1px solid #33333320", width: "100%", paddingBottom: "25px"}}>
                <h1>Вход в аккаунт</h1>
                <p style={{color: '#44444497'}}>ПАО «Гидроавтоматика»</p>
            </div>
            <br/>

            <div className="logBox" style={{width: "40%"}}>
                <h2>Заполните поля</h2>
                <p>* Напишите ваш Логин</p>
                <input value={login_} onChange={(e) => setLogin(e.target.value)} placeholder="Логин" />
                <p>* Напишите ваш Пароль</p>
                <input type="password" value={password_} onChange={(e) => setPass(e.target.value)} placeholder="Пароль" />
                <br/>
                <button style={{marginRight: "10px"}} onClick={() => login(login_, password_)}>Отправить</button>
                <button onClick={() => navigate('/')}>Обратно</button>
            </div>
        </div>
    )
}

export default LoginPage;