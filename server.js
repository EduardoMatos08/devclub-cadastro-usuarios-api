// Importação do Express e definição de JSON
import express from "express";
const app = express();
app.use(express.json());

// Importação do Prisma - DevDependence
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Importação do CORS - Liberação do CORS para o acesso à API
import cors from 'cors';
app.use(cors())

// Definindo Porta | http://localhost:3000
const port = 3000;
app.listen(port, () => {
    console.log(`Servidor rodando em: localhost:${port}`);
});

// Rota GET - Lê informações | ":" Busca o usando o nome da variável (Route Params)
app.get("/users", async (req, res) => {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
});

// Rota POST - Publica informações | Body Param é usado no método Post | Utiliza JSON
app.post("/users", async (req, res) => {
    // Promisse
    let user = await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
        },
    });
    console.log(user);
    res.status(201).json({ message: "Usuário criado com sucesso!" });
});

// Rota PUT - Edita informações | Route Param é usado no método Put | Utiliza o link
app.patch("/users/:id", async (req, res) => {
    // Promisse
    let user = await prisma.user.update({
        where: {
            id: req.params.id,
        },
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
        },
    });
    console.log('Usuário atualizado:', user);
    res.status(202).json({ message: "Usuário editado com sucesso!" });
});

// Rota DELETE - Deleta informações | Route Param é usado no método Delete | Utiliza o link
app.delete("/users/:id", async (req, res) => {
    // Promisse
    await prisma.user.delete({
        where: {
            id: req.params.id,
        }
    });
    res.status(204).json({ message: "Usuário deletado com sucesso!" });
});