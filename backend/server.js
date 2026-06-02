const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/lead", (req, res) => {

    console.log("Lead recebido:");

    console.log(req.body);

    res.status(200).json({
        success: true,
        message: "Lead recebido com sucesso"
    });

});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});