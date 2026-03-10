//==================================
// NOSSA API DE CACHORROS
// Feita com Node.js + Express

// Agora as fotos NÃO são mais baixadas automaticamente
// Elas devem existir manualmente na pasta 

//data/fotos/
//==================================

//importar o framework express para criar o servidor
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const cachorros = require("./data/dogs.json");
const app = express();
const PORT = 3000;
app.use(cors());
//
app.use(
    "/fotos",
    express.static(
        path.join(__dirname, "data/fotos")
    )
);

function sortear (array){
    const i = Math.floor(Math.random() * array.length)
    return array [i]
}
app.get("/api/cachorros/aleatorio", (req, res) => {
    const item = sortear(todasAsFotos)
    res.json({
        status: "sucess",
        message: `http://localhost:${PORT}/fotos/${item}`
    });
});

//
app.get("/api/cachorro/:raca", (req,res) => {
    if(!cachorros[raca]){
        res.status(404).json({
            status: "error",
            message:`Raça "${raca}" não encontrada`
        });
        return;
    }
    const item= sortear(cachorros[raca]);
    res.json({
        status:"sucess",
        message: `http://localhost:${PORT}/fotos/${item}`
    });
});

app.listen(PORT, () =>{
    console.log(` Servidor rodando em http://localhost:${PORT}`);
    console.log(` Coloque as fotos manualmente em : data/fotos`);
});