 import express from "express"


 const app = express()
 const port = 8080
 app.use(express.json())
 app.get("heloo",(req,res)=>{
    res.send("hello server from express")
 })
 app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`)
 })