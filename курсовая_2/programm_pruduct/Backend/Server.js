import cors from "cors";
import express from "express";
import mysql from "mysql2";
import 'dotenv/config'

const app = express();
app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: process.env.HOST,
    port: process.env.PORT,
    user: process.env.USER,
    database: process.env.DBNAME,
    password: process.env.PASSWORD
}).promise();

//вход в аккаунт
app.post("/login", async(req, res) => {
    try {
        const {login, password} = req.body;
        let result;
        if (login.toLowerCase().includes("admin")) {
            [result] = await connection.query(`
                SELECT 
                    e.name,
                    e.last_name,
                    u.login,
                    u.role
                FROM employeers e
                join users_data u on e.user_data = u.id_user  
                where u.login = ? && u.password = ?     
            `, [login, password]);
        }
        else if (login.toLowerCase().includes("user")) {
            [result] = await connection.query(`
                SELECT 
                    r.rname,
                    r.rlast_name,
                    u.login,
                    u.role
                FROM repairmans r
                join users_data u on r.user_data_id = u.id_user 
                where u.login = ? && u.password = ?    
            `, [login, password])
        }
        if (result.length == 0) {
            return res.status(400).json("что-то полшло не так")
        }
        return res.status(200).json(result)
    } catch (error) {
        console.log(error);
        res.status(500).json();
    }
})

//вывод оборудования
app.get("/getequipment", async(req, res) => {
    try {
        const [result] = await connection.query(`
            SELECT e.id_equipment, 
                e.inventory_number, 
                e.name, 
                e.model, 
                e.commissioning_date, 
                f.fname, 
                f.block_number 
            FROM equipments e
            join factory_floors f on e.id_factory_floor = f.id_factory_floor    
        `)
        console.log(result)
        if (result.length == 0) {
            res.status(400).json("перепроверьте данные")
        }
        return res.status(200).json(result)
    } catch (error) {
        res.status(500).json(error)
        console.log(error)
    }
})

//вывод сотрудников
app.get("/getemployeers", async(req, res) => {
    try {
        console.log("bdr")
        const [result] = await connection.query(`SELECT id_employeer, last_name, name FROM employeers`)
        if(result.length == 0) {
            res.status(400).json("что-то пошло не так")
        }
        console.log(result)
        return res.status(200).json(result)
    } catch(error) {
        res.status(500).json(error)
        console.log(error)
    }
})
//вывод ремонтников
app.get("/getrepairmans", async(req, res) => {
    try {
        console.log("bdr")
        const [result] = await connection.query(`SELECT id_repairman, rlast_name, rname FROM repairmans`)
        if(result.length == 0) {
            res.status(400).json("что-то пошло не так")
        }
        console.log(result)
        return res.status(200).json(result)
    } catch(error) {
        res.status(500).json(error)
        console.log(error)
    }
})

//вывод приоритетов
app.get("/getpriority", async(req, res) => {
    try {
        console.log("bdr")
        const [result] = await connection.query(`SELECT * FROM priority`)
        if(result.length == 0) {
            res.status(400).json("что-то пошло не так")
        }
        console.log(result)
        return res.status(200).json(result)
    } catch(error) {
        res.status(500).json(error)
        console.log(error)
    }
})

//вывод типов ремонта
app.get("/getrepairtype", async(req, res) => {
    try {
        console.log("bdr")
        const [result] = await connection.query(`SELECT * FROM repairs_type;`)
        console.log(result)
        return res.status(200).json(result)
    } catch(error) {
        res.status(500).json(error)
        console.log(error)
    }
})

//вывод заявлений
app.get("/getapplication", async(req, res) => {
    try {
        const [result] = await connection.query(`
            SELECT 
                a.id_application,
                a.id_equipment,
                em.last_name,
                em.name,
                em.phone,
                a.subbmission_date,
                a.description,
                rm.rlast_name,
                rm.rname,
                rm.phone,
                a.planned_date,
                r.rvalue,
                p.pvalue,
                s.svalue
            FROM applications a
            join employeers em on a.subbmitted_by = em.id_employeer
            join repairmans rm on a.assigned_to = rm.id_repairman
            join repairs_type r on a.id_repair = r.id_repair_type
            join priority p on a.id_priority = p.id_priority
            join application_status s on a.id_status = s.id_application_status    
        `)
        console.log(result)
        if (result.length == 0) {
            res.status(400).json("перепроверьте данные")
        }
        return res.status(200).json(result)
    } catch (error) {
        res.status(500).json(error)
        console.log(error)
    }
})

//добавить заявление
app.post("/addapplication", async(req, res) => {
    try{
        const {id_equipment, subbmitted_by, subbmission_date, description, assigned_to, planned_date, id_repair, id_priority} = req.body;
        await connection.query(`
            insert into applications (id_equipment, subbmitted_by, subbmission_date, description, assigned_to, planned_date, id_repair, id_priority, id_status) values (?, ?, ?, ?, ?, ?, ?, ?, ?)    
        `, [id_equipment, subbmitted_by, subbmission_date, description, assigned_to, planned_date, id_repair, id_priority, 1])
        res.status(201).json("добавилось")
    } catch(error) {
        res.status(500).json(error)
    }
})

//обновить статус заявления
app.put("/updateapplicationstatus", async(req, res) => {
    try {
        const {status, id_application} = req.body;
        const [id] = await connection.query(`
            SELECT id_application_status FROM application_status where svalue = ?;
        `, status)
        console.log(id);
        await connection.query(`
            update applications set id_status = ? where id_application = ?
        `, [id[0].id_application_status, id_application])
        res.sendStatus(204).json("выполнено")
    } catch (error) {
        res.status(500).json(error)
        console.log(error)
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Listen at port: ", PORT)
})