const { isAsyncFunction } = require("util/types");
const {produtoModel} = require("../models/produtoModel");

const produtoController = {
    /**
     * control total do banco de dados 
     * @async
     * @function listarProdutos
     * @param {object} req objeto da requisição
     * @param {object} res objeto da resposta
     * @returns {promise<void>} retorna uma resposta json com a lista de produtos
     * @throws mostra no console e retorna erro 500 se ocorrer falha ao buscar os produtos
     */

    
    listarProdutos: async (req, res) => {
        try {
            
            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos)

        } catch (error) {
            console.error('erro ao listar produtos', error);
            res.status(500).json({erro: 'erro ao buscar produtos.'});
        }
    },
    /**
     * controlador que cria um novo produto no banco de dados
     * 
     * @async
     * @function criarProduto
     * @param {object} req objeto da requisição
     * @param {object} res objeto da resposta
     * @returns {promise<void>} mensagem de sucesso
     * @throws {400} se algum campo nao for prenchido corretamente
     * @throws {500} se ocorrer erro interno no servidor
     * 
     * @example
     * POST/produtos
     * BODY:
     * {
     *      "nomeProduto": "camiseta"
     *      "precoProduto": "49.99"
     * }
     * 
     */
    
    criarProduto: async(req, res) => {

        try {
            
            const {nomeProduto, precoProduto} = req.body;


            if(nomeProduto == undefined || nomeProduto.trim() == ""|| precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json ({erro: "campos obrigatorios não prenchidos"});
            }

            await produtoModel.inserirProduto(nomeProduto, precoProduto);

            res.status(201).json({message: "produto cadastrado com sucesso"})

        } catch (error) {
            console.error('erro ao cadastrar produto:', error);
            res.status(500).json({erro: 'erro ao inserir produtos.'});
        }
    }
}

module.exports = {produtoController};