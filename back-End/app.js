const express = require("express")
const cors =require("cors")
const app = express()
require("./db/snowflake");
const studentRouter = require("./route/student")
app.use(cors())
app.use(express.json())

app.use("/student",studentRouter);
app.get("/",(req,res)=>{
    res.json({
        message:"hi sameer"
    })
});

module.exports = app;