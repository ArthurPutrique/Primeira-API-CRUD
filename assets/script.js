const express = require("express");
const app = express();
app.use(express.json());

const port = 3000;
app.set("json spaces", 4);

const estoque = [
  { id: 1, Produto: "Filtro de Oleo", Preco: 100 },
  { id: 2, Produto: "Junta Cabeçote", Preco: 89 },
  { id: 3, Produto: "Chave de roda", Preco: 49 },
];

// Lista todo o estoque
app.get("/estoque", (req, res) => {
  res.status(200).json(estoque);
});

// Adiciona produto ao estoque
app.post("/estoque", (req, res) => {
  const { Produto, Preco } = req.body;

  if (!Produto || Preco === undefined) {
    return res.status(400).json({
      erro: "Informe o nome e o preço do produto.",
    });
  }

  const novoProduto = {
    id: estoque.length ? estoque[estoque.length - 1].id + 1 : 1,
    Produto,
    Preco,
  };

  estoque.push(novoProduto);

  res.status(201).json(novoProduto);
});

// Pega produto por ID
app.get("/estoque/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = estoque.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({
      mensagem: "Produto não encontrado!",
    });
  }

  res.status(200).json(produto);
});

// DELETE produto por ID
app.delete("/estoque/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = estoque.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      mensagem: "Produto não encontrado!",
    });
  }

  const produtoRemovido = estoque.splice(index, 1);

  res.status(200).json({
    mensagem: "Produto removido com sucesso!",
    produto: produtoRemovido[0],
  });
});

// Atualiza produto por ID
app.put("/estoque/:id", (req, res) => {
  const id = Number(req.params.id);

  const { Produto, Preco } = req.body;

  const index = estoque.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      mensagem: "Produto não encontrado!",
    });
  }

  if (!Produto || Preco === undefined) {
    return res.status(400).json({
      mensagem: "Informe o nome e o preço do produto!",
    });
  }

  estoque[index] = {
    id,
    Produto,
    Preco,
  };

  res.status(200).json({
    mensagem: "Produto atualizado com sucesso!",
    produto: estoque[index],
  });
});

// Servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});