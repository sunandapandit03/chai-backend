const mysql = require('mysql2');
const express = require('express');
const multer = require('multer');

const app = express();


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Purkhoo@2007',
  database: 'your_database_name'
});

db.connect((err) => {
  if (err) {
    console.log("Connection Error:", err);
  } else {
    console.log(" Connected to MySQL!");
  }
});


const upload = multer({
  dest: "uploads/"
});

app.get("/", (req, res) => {
  res.send("Backend is running ");
});


// app.get('/jokes',(req,res)=>{
//   const jokes=[
//     {
//       id:1,
//       title:'A JOKE',
//       content:'THIS IS A JOKE'
//     }
//   ];
//   res.send(jokes);
// });


app.post("/analyze", upload.single("image"), (req, res) => {
  const file = req.file;

  if (!file) {
    return res.status(400).json({
      error: "No image uploaded"
    });
  }

  console.log("Uploaded file:", file);

  
  const result = {
    crackDetected: Math.random() > 0.5,
    severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
    risk: "Analysis complete"
  };

 
  const sql = `INSERT INTO predictions 
    (image_name, crack_detected, severity, risk) 
    VALUES (?, ?, ?, ?)`;

  db.query(sql, [
    file.originalname,
    result.crackDetected ? 1 : 0,
    result.severity,
    result.risk
  ], (err) => {
    if (err) {
      console.log("DB Error:", err);
    } else {
      console.log(" Result saved to DB!");
    }
  });

  
  res.json(result);
});



app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});