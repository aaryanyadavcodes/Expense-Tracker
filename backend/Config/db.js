import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    database:process.env.DB_DBNAME
})

pool.connect()
.then(() =>{
    console.log("database connection successfully executed");
})
.catch((err) =>{
    console.log("error in database connection",err)
})

export default pool