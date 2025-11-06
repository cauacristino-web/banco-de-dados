const {sql, getConnection} = require("../config/db");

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
    }
};

module.exports = {produtoModel};