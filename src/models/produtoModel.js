const { sql, getConnection } = require("../config/db");

const produtoModel = {
    /**
     * busca todos os produtos nos bancos de dados.
     * 
     * @async
     * @function buscarTodos
     * @returns {promise<Array>} retorna uma lista com todos os produtos.
     * @throws mostra e propaga o erro caso a busca falhe.
     */

    buscarTodos: async () => {
        try {
            const pool = await getConnection();

            const querySQL = 'SELECT * FROM produtos ';

            const result = await pool.request()
                .query(querySQL);

            return result.recordset;


        } catch (error) {
            console.error("erro ao buscar produto", error);
            throw error;
        }
    },

    /**insere um novo produto no banco de dados
     * @async
     * @function inserirProduto 
     * @param {string} nomeProduto - nome do produto cadastrado
     * @param {number} precoProduto - preço do produto cadastrado
     * @return {promise<void>} nao retorna nada apenas executa a inserção
     * @throws mostra no console e propaga o erro caso a inserção falhe
     */
    inserirProduto: async (nomeProduto, precoProduto) => {
        try {

            const pool = await getConnection();

            const querySQL = `
                INSERT INTO produtos (nomeProduto, precoProduto)
                VALUES (@nomeProduto, @precoProduto)
            `

            await pool.request()
                .input("nomeProduto", sql.VarChar(100), nomeProduto)
                .input("precoProduto", sql.Decimal(10, 2), precoProduto)
                .query(querySQL);


        } catch (error) {
            console.error("erro ao inserir produto", error);
            throw error;
        }
    },

};

module.exports = { produtoModel };