import express from "express";
import { PrismaClient } from '@prisma/client';

// Inicializa o Prisma
const prisma = new PrismaClient();
const app = express();

app.use(express.json());

// Rota para CRIAR usuários no MongoDB
app.post('/usuarios', async (req, res) => {
    try {
        // Salva no banco de dados real usando o Prisma
        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        });

        // Retorna o usuário criado e o status 201
        res.status(201).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao criar usuário. Verifique se o e-mail já existe." });
    }
});

// Rota para LISTAR usuários vindos do MongoDB
app.get('/usuarios', async (req, res) => {
    try {
        // Busca todos os registros na coleção User
        const allUsers = await prisma.user.findMany();
        
        res.status(200).json(allUsers);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar usuários no banco de dados." });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});