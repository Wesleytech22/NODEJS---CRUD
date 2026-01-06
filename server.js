import express from "express";
import pkg from '@prisma/client';

// Correção para importar o PrismaClient em ES Modules (Node v25)
const { PrismaClient } = pkg;

/**
 * No Prisma 7, o construtor exige um objeto de configuração.
 * Passar {} faz com que ele utilize as definições do seu prisma.config.ts
 */
const prisma = new PrismaClient({}); 

const app = express();

// Middleware para o Express entender JSON
app.use(express.json());

// Rota POST: Criar usuário no MongoDB
app.post('/usuarios', async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        });

        res.status(201).json(user);
    } catch (error) {
        console.error("Erro ao criar:", error);
        res.status(500).json({ 
            error: "Erro ao criar usuário.",
            details: error.message 
        });
    }
});

// Rota GET: Listar todos os usuários do MongoDB
app.get('/usuarios', async (req, res) => {
    try {
        const allUsers = await prisma.user.findMany();
        res.status(200).json(allUsers);
    } catch (error) {
        console.error("Erro ao listar:", error);
        res.status(500).json({ error: "Erro ao buscar usuários no banco." });
    }
});

// Inicia o servidor
app.listen(3000, () => {
    console.log('🚀 Servidor rodando na porta 3000');
});