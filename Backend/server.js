const app = require('./src/app');
require('dotenv').config();
const mongoose = require('./src/config/database')

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})
