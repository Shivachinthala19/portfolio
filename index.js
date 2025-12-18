const express = require("express");

const app = express()

app.get("http://127.0.0.1:5500/index/style.html",(request,response)=>{
    response.send("successfull")
})

app.listen(3000)