const express = require('express');
const router = express.Router();

// Mock data (simulando um banco de dados)
let moradores = [
  { id: 1, nome: "João Silva", apartamento: "101", telefone: "11999999999" }
];

let correspondencias = [
  { id: 1, moradorId: 1, tipo: "Carta", dataRecebimento: "2025-10-07" }
];

let reservas = [
  { id: 1, moradorId: 1, area: "Salão de Festas", data: "2025-10-15" }
];

let financas = [
  { id: 1, tipo: "Receita", descricao: "Pagamento de condomínio", valor: 500.00, data: "2025-10-01" }
];

// ROTAS DE MORADORES
router.post('/moradores', (req, res) => {
  const { nome, apartamento, telefone } = req.body;
  const novoMorador = { id: moradores.length + 1, nome, apartamento, telefone };
  moradores.push(novoMorador);
  res.status(201).json({ message: "Morador cadastrado com sucesso!", morador: novoMorador });
});

router.get('/moradores', (req, res) => {
  res.json(moradores);
});

// ROTAS DE CORRESPONDÊNCIAS
router.post('/correspondencias', (req, res) => {
  const { moradorId, tipo, dataRecebimento } = req.body;
  const novaCorrespondencia = { id: correspondencias.length + 1, moradorId, tipo, dataRecebimento };
  correspondencias.push(novaCorrespondencia);
  res.status(201).json({ message: "Correspondência registrada com sucesso!", correspondencia: novaCorrespondencia });
});

router.get('/correspondencias', (req, res) => {
  res.json(correspondencias);
});

// ROTAS DE RESERVAS
router.post('/reservas', (req, res) => {
  const { moradorId, area, data } = req.body;
  const novaReserva = { id: reservas.length + 1, moradorId, area, data };
  reservas.push(novaReserva);
  res.status(201).json({ message: "Reserva realizada com sucesso!", reserva: novaReserva });
});

router.get('/reservas', (req, res) => {
  res.json(reservas);
});

// ROTAS DE FINANÇAS
router.post('/financas', (req, res) => {
  const { tipo, descricao, valor, data } = req.body;
  const novoRegistro = { id: financas.length + 1, tipo, descricao, valor, data };
  financas.push(novoRegistro);
  res.status(201).json({ message: "Registro financeiro adicionado com sucesso!", registro: novoRegistro });
});

router.get('/financas', (req, res) => {
  res.json(financas);
});

module.exports = router;