const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require("./routes/authRoutes");
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

//resgiser //

app.use("/api/auth", authRoutes);

const server = http.createServer(app);
server.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`); 
})

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log(`server is listing on ${PORT}`);
})
.catch((err) => {
    console.error('Error connecting to MongoDB', err);
});