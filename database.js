const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const criarTabela = async () => {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS pacientes(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    
    nome_paciente TEXT,
    idade TEXT,
    foto_paciente TEXT,
    responsavel_paciente TEXT,
    estado_saude TEXT,
    acompanhamento TEXT,
    dia_visita TEXT,
    status_visita TEXT DEFAULT 'Visita Pendente'
     
);`);

  console.log("Tabela de pacientes pronta!");

  const checagem = await db.get(`SELECT COUNT (*) AS total FROM pacientes`);

  if (checagem.total === 0) {
    await db.exec(`

    INSERT INTO pacientes(
  nome_paciente, idade, foto_paciente, responsavel_paciente, estado_saude, acompanhamento, dia_visita) VALUES

    ('Geralda Silva', '84', 'https://media.gazetadopovo.com.br/2023/02/14165901/16x9-shutterstock_1815235466.jpg', 'Jorge Silva, filho', 'Problemas de memória e mobilidade reduzida', 'Cuidados na higiene, troca de fraudas e auxilio na alimentação', 'Todos os dias á tarde'),
    
    ('Moacir Neto', '79', 'https://pt.vecteezy.com/foto/48890137-fechar-se-retrato-do-a-idosos-homem-com-branco-cabelo-e-barba', 'Jovita Neto, esposa', 'Pressão alta e leve isquemia', 'Acompanhamento nas consultas e verificar sinais vitais', 'Quinta a sexta'),
   
    ('Apacerida Soares', '71', 'https://blog.unimedcascavel.coop.br/wp-content/uploads/2024/10/FOTO-IDOSA-1024x669.png', 'Luana Soares, neta', 'Hernia de disco e problemas intestinais', 'Praticar atividade física, alimentação e administração de remédios', 'Todos os dias pela manhã'),
    
    ('Lindomar Aragão', '82', 'https://estaticos.opara.me/outraspalavras/uploads/2018/05/01035113/180611-Idosos.jpg', 'Rosangela Aragão, filha', 'Problema cardíaco', 'Admistração de remédios e acompanhamento em consultas', 'Todos os dias as 18h')
    
    `);
  } else {
    console.log(`Tabela com o todal de ${checagem.total} pacientes`);
  }

  //------- READ ----------
  const todosPacientes = await db.all("SELECT * FROM pacientes");
  console.table(todosPacientes);

  //----- UPDATE -------------

  await db.run(`
UPDATE pacientes
SET status_visita = 'Visita Realizada'
WHERE dia_visita = 'Quinta a sexta'
`);

  console.log("Dia de visita feito!");

  //---------------
  console.log("Tabela Final");
  const tabelaFinal = await db.all(`SELECT * FROM pacientes`);
  console.log(tabelaFinal);

  return db;
};

module.exports = { criarTabela };
