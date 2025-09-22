import express from "express"
const app = express()


app.use(express.json())



app.get(`/health`,async(req,res)=>{
    res.send("Running well")
})




app.listen(3000,()=>{
    console.log(`Port running on`,3000)
})