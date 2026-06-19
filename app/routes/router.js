const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const { validarCPF } = require("../helpers/validacoes");
 
router.post(
  "/index",
    body("nome").isLength({ min: 3 }).withMessage('O nome deve ter no mínimo 3 caracteres!'),
    body("email").isEmail().withMessage('O e-mail deve ser válido!'),
    body("cpf").isLength({ min: 11, max: 11 }).withMessage('O CPF deve ter 11 dígitos!')
        .custom((value) => {
            if (validarCPF(value)) return true;
            throw new Error('CPF inválido!');
        }),
    body("valor").isFloat({ gt: 0 }).withMessage('O valor deve ser numérico e maior que zero!'),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render("pages/index", { resultado: null, listaErros: errors.array(), campos: req.body });
        }

        // Lógica de Cálculo de Comissão
        const valorVenda = parseFloat(req.body.valor);
        let percentual = 0.03;
        if (valorVenda > 5000 && valorVenda <= 15000) percentual = 0.05;
        else if (valorVenda > 15000) percentual = 0.07;

        const valorComissao = valorVenda * percentual;

        // Formatação para exibição (Moeda Brasileira)
        const resultadoFormatado = {
            nome: req.body.nome,
            cpf: req.body.cpf,
            valorVenda: valorVenda.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
            percentual: (percentual * 100) + "%",
            valorComissao: valorComissao.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        };

        return res.render("pages/index", { resultado: resultadoFormatado, listaErros: [], campos: req.body });
    }
);

module.exports = router;