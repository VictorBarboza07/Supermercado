const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para receber JSON no body
app.use(express.json());

// Importando rotas
const { produtosRouter } = require("./produtos");
const clientesRouter = require("./clientes");
const fornecedoresRouter = require("./fornecedores");
const pedidosRouter = require("./pedidos");
const categoriasRouter = require("./categorias");

// Usando as rotas
app.use(produtosRouter);
app.use(clientesRouter);
app.use(fornecedoresRouter);
app.use(pedidosRouter);
app.use(categoriasRouter);

// Rota inicial
app.get("/", (req, res) => {
  res.send("🚀 API do Mercado Online está rodando!");
});

// Subindo o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
