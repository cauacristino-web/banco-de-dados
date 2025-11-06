const sql = require("mssql");

const config = {
    user: "sa",
    password: "123456789",
    server: "localhost",
    database: "LojaEspricio",
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};
/**
 * Cria e retoran uma coneção com o banco de dados slq server
 * 
 * 
 * @async
 * @function getConnection
 * @returns {promise<object>} Retorna o objeto de conecção com o banco de dados 
 * @throws mostra no console os erros se ocorrer erro na conexão
 */
async function getConnection() {
    try {
        const pool = await sql.connect(config);

        return pool;



    } catch (error) {
        console.error(`erro na conexão sql server:`, error);
    }
};


// (async () => {
//     const pool = await getConnection();

//     const result = await pool.request().query("select * FROM produtos");

//     console.log(result.recordset);
// })()

module.exports = {sql, getConnection};