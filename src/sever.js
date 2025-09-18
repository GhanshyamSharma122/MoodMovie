import app from './app.js'
import dotenv from "dotenv"
dotenv.config()
app.listen(process.env.PORT,(error)=>{
    console.log(`server running on port ${process.env.PORT}`)
})