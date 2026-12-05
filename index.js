import express from "express";

import livroroutes from "./src/routes/livro.routes.js";

const app = express();

app.use(express.json());

app.use(livroroutes);

const porta = 3000;
app.listen(porta, () => console.log(`Servidor rodando em http://localhost:${porta}`));