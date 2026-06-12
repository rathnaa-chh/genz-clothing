const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "genz_clothing_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});


// REGISTER
app.post("/Register", (req,res)=>{

  const {name,email,password} = req.body;

  const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

  db.query(sql,[name,email,password],(err,result)=>{
    if(err) return res.json({success:false,message:"Email already used"});
    
    res.json({success:true,message:"Register successful"});
  });

});


// LOGIN
app.post("/Login",(req,res)=>{

  const {email,password} = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql,[email,password],(err,result)=>{

    if(result.length>0){

      res.json({
        success:true,
        role:result[0].role,
        user:result[0]
      });

    }else{

      res.json({
        success:false,
        message:"Invalid login"
      });

    }

  });

});


app.listen(3000,()=>{
  console.log("Server running on http://localhost:3000");
});