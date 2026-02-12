const express = require("express");
const mongoose = require("mongoose");


const app = express();
app.use(express.json());

app.use('/api', require('./routes/accountRoute'));


mongoose.connect("mongodb://127.0.0.1:27017/ATM")
   .then(() => console.log("Connected to MongoDB"))
   .catch((err) => console.error("Could not connect to MongoDB", err));




app.listen(3000, () => {
 console.log("Server running at http://localhost:3000");
});

