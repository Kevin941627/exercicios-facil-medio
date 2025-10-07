const express = require('express');
const router = express.Router();

// Mock data (simulando um banco de dados)
let animais = [
  { id: 1, nome: "Bidu", especie: "Cachorro", idade: 3, descricao: "Muito brincalhão e amigável." }
];

// Rota para CADASTRAR um novo animal (Create)
router.post('/', (req, res) => {
  const { nome, especie, idade, descricao } = req.body;
  const novoAnimal = {
    id: animais.length + 1,
    nome,
    especie,
    idade,
    descricao
  };
  animais.push(novoAnimal);
  res.status(201).json({ message: "Animal cadastrado com sucesso!", animal: novoAnimal });
});

// Rota para LISTAR todos os animais disponíveis (Read)
router.get('/', (req, res) => {
  res.json(animais);
});

// Rota para CONSULTAR um animal específico por ID (Read)
router.get('/:id', (req, res) => {
  const animal = animais.find(a => a.id === parseInt(req.params.id));
  if (!animal) return res.status(404).send('Animal não encontrado.');
  res.json(animal);
});

// Rota para ATUALIZAR informações de um animal (Update)
router.put('/:id', (req, res) => {
  const animal = animais.find(a => a.id === parseInt(req.params.id));
  if (!animal) return res.status(404).send('Animal não encontrado.');

  const { nome, especie, idade, descricao } = req.body;
  animal.nome = nome || animal.nome;
  animal.especie = especie || animal.especie;
  animal.idade = idade || animal.idade;
  animal.descricao = descricao || animal.descricao;

  res.json({ message: `Animal ${req.params.id} atualizado com sucesso!`, animal });
});

// Rota para REMOVER um animal do cadastro (Delete)
router.delete('/:id', (req, res) => {
  const index = animais.findIndex(a => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Animal não encontrado.');

  const removido = animais.splice(index, 1);
  res.json({ message: `Animal ${req.params.id} removido com sucesso!`, removido });
});

module.exports = router;