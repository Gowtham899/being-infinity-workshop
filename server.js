const express = require("express")
const app = express()
const port = process.env.port || 3000
app.use(express.static("frontend"))
app.listen(port, function (){
    console.log("server is running in http://localhost:3000",port)
})