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
    }
}

module.exports = {produtoController};