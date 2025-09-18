import express from "express";
import cors from "cors"
const app=express()
app.use(cors({
    origin:'*',
}))
app.use(express.json({
    limit:'16kb'
}))
app.use(express.urlencoded({
    limit:'16kb'
}))
import movieRouter from "./routes/movie.route.js"
app.use(movieRouter)
export default app