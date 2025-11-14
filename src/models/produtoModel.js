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


    /**
     * busca apenas um produto no banco de dados
     * 
     * @async
     * @function buscarUm
     * @param {string} idProduto - id produto em wiud no banco de dados.
     * @returns {promise<Array>} - retorna um produto caso encontre no banco de dados.
     * @throws mostra no console e propaga o erro caso a busca falhe.
     */
    buscarUm: async (idProduto) => {
        try {

            const pool = await getConnection();

            const querySQL = `
                SELECT * FROM Produtos 
                WHERE idProduto = @idProduto            
            `;

            const result = await pool.request()
                .input('idProduto', sql.UniqueIdentifier, idProduto)
                .query(querySQL);

            return result.recordset;

        } catch (error) {
            console.error("erro ao buscar o produto", error);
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


    /**
     * atualiza o produto no banco de dados
     * 
     * @async
     * @function atualizarProduto
     * @param {string} idProduto - id do produto em uuid no banco de dados.
     * @param {string} nomeProduto - nome do produto a ser atualizado,
     * @param {number} precoProduto - preço do produto a ser atualizado
     * @returns {promise<void>} - nao retorna nada apenas executa a atualização
     * @throws mostra no console e propaga o erro caso a atualização falhe.
     */
    atualizarProduto: async (idProduto, nomeProduto, precoProduto) => {
        try {

            const pool = await getConnection();

            const querySQL = `
      UPDATE produtos
      SET nomeProduto = @nomeProduto,
        precoProduto = @precoProduto
        WHERE idProduto = @idProduto          
`;

            await pool.request()
                .input('idProduto', sql.UniqueIdentifier, idProduto)
                .input('nomeProduto', sql.VarChar(100), nomeProduto)
                .input('precoProduto', sql.Decimal(10, 2), precoProduto)
                .query(querySQL);

        } catch (error) {
            console.error("erro ao atualizar produto", error);
            throw error;
        }
    }


};

module.exports = { produtoModel };