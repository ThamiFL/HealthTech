const express = require("express");
const { criarTabela } = require("./database");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <body>
      <h1> Tabela de Pacientes </h1>
    </body>
  `);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

app.get("/pacientes", async (req, res) => {
  const db = await criarTabela();
  const listaPacientes = await db.all(`SELECT * FROM pacientes`);
  res.json(listaPacientes);
});
