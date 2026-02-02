const express = require("express");

const app = express();

app.post("/online_server", (req, res)=>{
    console.log(" POST offline request is here ", req);
    res.json({sucess: true})
})
app.get("/online_server", (req, res)=>{
    console.log(" GET offline request is here ", req);
    res.json({sucess: true})
})

app.listen(5900, ()=>{
    console.log("server is on port 5900");
})