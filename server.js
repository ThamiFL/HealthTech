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

app.get("/pacientes", async (req, res) => {
  const db = await criarTabela();
  const listaPacientes = await db.all(`SELECT * FROM pacientes`);
  res.json(listaPacientes);
});
//----
app.get("/pacientes/:id", async (req, res) => {
  const { id } = req.params;
  const db = await criarTabela();
  const pacienteEspecifico = await db.all(
    `SELECT * FROM pacientes WHERE id = ?`,
    [id],
  );
  res.json(pacienteEspecifico);
});

//---- Postando: Post
app.post("/pacientes", async (req, res) => {
  const db = await criarTabela();

  const {
    nome_paciente,
    idade,
    foto_paciente,
    responsavel_paciente,
    estado_saude,
    acompanhamento,
    dia_visita,
  } = req.body;

  await db.run(
    `INSERT INTO pacientes (
      nome_paciente,
      idade,
      foto_paciente,
      responsavel_paciente,
      estado_saude,
      acompanhamento,
      dia_visita
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      nome_paciente,
      idade,
      foto_paciente,
      responsavel_paciente,
      estado_saude,
      acompanhamento,
      dia_visita,
    ],
  );
  res.send(
    `Novo paciente registrado na tabela: Paciente ${nome_paciente} idade ${idade}, seu estado de saúde é ${estado_saude}.`,
  );
});
//------- PUT
app.put("/pacientes/:id", async (req, res) => {
  const { id } = req.params;
  const { estado_saude, dia_visita } = req.body;
  const db = await criarTabela();
  await db.run(
    `
  UPDATE pacientes
  SET estado_saude = ?, dia_visita = ?
  WHERE id = ?
  `,
    [estado_saude, dia_visita, id],
  );

  res.send(
    `Paciente ${id} está com ${estado_saude}, seu dia de visita é ${dia_visita}`,
  );
});

//---- DELETE
app.delete("/pacientes/:id", async (req, res) => {
  const { id } = req.params;
  const db = await criarTabela();

  await db.run(`DELETE FROM pacientes WHERE id = ?`, [id]);

  res.send(`O paciente ${nome_paciente} dispensou os serviços.`);
});

//---------- PORTA

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
