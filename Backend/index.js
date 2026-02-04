const express = require("express")
const cors = require('cors')

const urlRouter= require("./router/url.routes.js")
const {authenticationMiddleware}=require('./middlewares/auth.middleware.js')
const userRoute = require("./router/user.router.js")
require("dotenv").config()
const app = express()
app.use(express.json())
app.use(authenticationMiddleware)
const PORT = process.env.PORT 
app.get("/",(req,res)=>{
    res.send("connecttt")
})
app.use(cors({
    origin:"http://localhost:3000",
    credentials :true ,
}))
app.use("/users",userRoute)
app.use(urlRouter)

app.listen(PORT , ()=>{
    console.log("listening to port ..............")
})