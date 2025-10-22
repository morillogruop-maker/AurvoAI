const express = require("express");
const app = express();
app.use(express.json());
app.get("/", (req,res)=>res.send("AurvoAI backend activo ⚡"));
app.listen(3000, ()=>console.log("Servidor AurvoAI corriendo en puerto 3000"));
