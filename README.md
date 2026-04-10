# 🧠 HealthTech

## Sobre o projeto

Este projeto propõe uma solução para a organização da rotina de uma cuidadora de idosos autônoma, que atende múltiplos pacientes com necessidades distintas.

## 🎯 Problema

### As informações dos pacientes estão:

Sem padronização.
Difíceis de consultar informações dos pacientes.

## 💡Solução Proposta

Desenvolvimento de uma API backend que permite o cadastro de pacientes, acompanhamento e data de visita.

---

## 💻 Tecnologias utilizadas

- Node.js
- Express
- SQLite
- SQLite3
- Postman

---

## 🛠️ Instalação

```bash
npm install
```

---

## ▶️ Como Executar

```bash
npm run dev
```

---

[Clique Aqui](http://localhost:4000)

---

## 🧾Tabela

| Pacientes            | Descrição                                                        |
| -------------------- | ---------------------------------------------------------------- |
| id                   | Idenficador único                                                |
| nome_paciente        | Nome completo do paciente                                        |
| idade                | Idade do paciente                                                |
| foto_paciente        | imagem do paciente                                               |
| responsavel_paciente | Nome e relação do responsável (ex: filho, neta, esposa)          |
| estado_saude         | Condições de saúde atuais e limitações do paciente               |
| acompanhamento       | Tipo de cuidado necessário (ex: higiene, alimentação, medicação) |
| dia_visita           | Dias de visita                                                   |
| status_visita        | Situação da visita (Visita realizade e visita pendente)          |

## 🔍 Endpoints

## 📌 Pacientes

### Registro de pacientes e registro de novos pacientes

```http
GET /pacientes
```

```
POST /pacientes
```

### Rota para buscar um paciente específico (ID)

```http
 GET /pacientes/:id
```
