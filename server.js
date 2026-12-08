import express from "express";
import cors from "cors";
import { PrismaClient } from "./generated/prisma/client.js";

const app = express();
app.get("/", (req, res) => {
  res.send("API Cadastro de Usuários funcionando!");
});
app.use(express.json());
app.use(cors({
  origin:"https://andrecerqueira-dev.github.io"
}));

const prisma = new PrismaClient();

app.get("/usuarios", async (req, res) => {
  const users = await prisma.user.findMany();

  res.status(200).json(users);
});

app.post("/usuarios", async (req, res) => {
  const user = await prisma.user.create({
    data: {
      email: req.body.email,
      age: req.body.age,
      name: req.body.name,
    },
  });

  res.status(201).json(user);
});

app.put("/usuarios/:id", async (req, res) => {
  const user = await prisma.user.update({
    where: {
      id: req.params.id,
    },
    data: {
      email: req.body.email,
      age: req.body.age,
      name: req.body.name,
    },
  });

  res.status(200).json(user);
});

app.delete("/usuarios/:id", async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id,
    },
  });

  res.status(200).json({ message: "Usuária deletado com sucesso!" });
});

app.get("/identificar-genero", async (req, res) => {
  try {
    const { nome } = req.query;

    const primeiroNome = nome.trim().split(" ")[0];

    const resposta = await fetch(
      `https://api.genderize.io?name=${encodeURIComponent(primeiroNome)}&country_id=BR&apikey=${process.env.GENDERIZE_API_KEY}`
    );

    const data = await resposta.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Erro ao identificar gênero" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor está rodando na porta ${PORT}`);
});


