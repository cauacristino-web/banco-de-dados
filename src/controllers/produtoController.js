const { isAsyncFunction } = require("util/types");
const { produtoModel } = require("../models/produtoModel");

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

            const { idProduto } = req.query;

            if (idProduto) {
                if (idProduto.length != 36) {
                    return res.status(400).json({ erro: "id do produto invalído!" });
                }

                const produto = await produtoModel.buscarUm(idProduto);

                return res.status(200).json(produto);
            }

            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos)

        } catch (error) {
            console.error('erro ao listar produtos', error);
            res.status(500).json({ erro: 'erro ao buscar produtos.' });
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

    criarProduto: async (req, res) => {

        try {

            const { nomeProduto, precoProduto } = req.body;


            if (nomeProduto == undefined || nomeProduto.trim() == "" || precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json({ erro: "campos obrigatorios não prenchidos" });
            }

            await produtoModel.inserirProduto(nomeProduto, precoProduto);

            res.status(201).json({ message: "produto cadastrado com sucesso" })

        } catch (error) {
            console.error('erro ao cadastrar produto:', error);
            res.status(500).json({ erro: 'erro ao inserir produtos.' });
        }
    },

    atualizarProduto: async (req, res) => {
        try {

            const { idProduto } = req.params;
            const { nomeProduto, precoProduto } = req.body;

            if (idProduto.length != 36) {
                return res.status(400).json({ erro: "id do produto invalído!" })
            }
            const produto = await produtoModel.buscarUm(idProduto);


            if (!produto || produto.length !== 1) {
                return res.status(404).json({ erro: 'produto não encontrado' });
            }



            const produtoAtual = produto[0];

            const nomeAtualizado = nomeProduto ?? produtoAtual.nomeProduto;
            const precoAtualizado = precoProduto ?? produtoAtual.precoProduto;






            await produtoModel.atualizarProduto(idProduto, nomeAtualizado, precoAtualizado);



            res.status(200).json({messagem: 'produto atualizado com sucesso'});







        } catch (error) {
            console.error('erro ao atualizar produto:', error);
            res.status(500).json({ erro: 'erro ao atualizar  produtos.' });  
        }
    }
}




module.exports = { produtoController };