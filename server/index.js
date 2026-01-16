const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/images', express.static('uploads'));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'genz_clothing_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
