
require('dotenv').config();
const app = require('./src/app');
const connectDB = require("./src/database/auth_db")

const PORT = 6001;

connectDB();

//app listen
app.listen(PORT, ()=>{
    console.log(`Server started on http://localhost:${PORT}`)
})