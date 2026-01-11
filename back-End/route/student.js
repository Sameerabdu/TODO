const express = require("express")
const router = express.Router()
const connection = require("../db/snowflake")

router.post("/add-student",(req,res)=>{
    const{NAME,AGE,GENDER,COURSE,EMAIL,JOINED_DATE} = req.body;
    const sql = `insert into Students_Data values(?,?,?,?,?,?)`;
    connection.execute({
        sqlText:sql,
        binds:[NAME,AGE,GENDER,COURSE,EMAIL,JOINED_DATE],
        complete:(err,statement,rows)=>{
            if(err){
                return res.status(500).json({
                    err:err.message
                })
            }
            res.json(rows)
        }
    })
})

router.get("/get-student",(req,res)=>{
    const sql= `select * from  Students_Data `
    connection.execute({
        sqlText:sql,
        complete:(err,statement,rows)=>{
            if(err){
                return res.status(500).json({
                    err:err.message
                })
            }
            res.json(rows)
        }
    })
})

router.put("/edit-student/:email",(req,res)=>{
     const{NAME,AGE,GENDER,COURSE,EMAIL,JOINED_DATE} = req.body;
     const{email} = req.params
     const sql =`update Students_Data set NAME=?,AGE=?,GENDER=?,COURSE=?,EMAIL=?,JOINED_DATE=? where EMAIL =?`
     connection.execute({
        sqlText:sql,
        binds:[NAME,AGE,GENDER,COURSE,EMAIL,JOINED_DATE,email],
        complete:(err,statement)=>{
            if(err){
                return res.status(500).json({
                    err:err.message
                })
            }
            res.json({
                message:"rows updated successfully",
                rowsChanged:statement.getNumUpdatedRows
            })
        }
     })

})


router.delete("/delete-student/:email",(req,res)=>{
    const {email}= req.params;
    const sql = `delete from Students_Data where EMAIL=?`
    connection.execute({
        sqlText:sql,
        binds:[email],
        complete:(err,statement)=>{
            if(err){
                return res.status(500).json({
                    err:err.message
                })
            }
            res.json({
                message:"successfully deleted",
                rowsChanged:statement.getNumRows
            })
        }
    })
})
module.exports = router;