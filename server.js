import express from "express";

const app = express();

// Middleware para permitir que o Express leia o corpo (body) das requisições em JSON
app.use(express.json());

// Banco de dados temporário em memória
const users = [];

// Rota para CRIAR usuários
app.post('/usuarios', (req, res) => {
    // Mostra no terminal o que foi enviado (ex: nome, email)
    console.log(req.body);

    // Salva os dados enviados dentro do nosso array
    users.push(req.body);

    // Retorna o status 201 (Criado) e uma mensagem
    res.status(201).send('Usuário criado com sucesso!');
});

// Rota para LISTAR usuários
app.get('/usuarios', (req, res) => {
    // Retorna a lista de usuários com status 200 (Sucesso)
    res.status(200).json(users);
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});