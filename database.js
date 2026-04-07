//Passo 1: Chamar o motor (sqlite3)
// É o pacote que realmente sabe como manipular arquivos no disco
const sqlite3 = require('sqlite3')

// Passo 2: Chamar o tradutor
// {open} É a função responsavel por estabelecer a conexão
// Ele localiza o arquivo database.dv e diz: "Node, pode comecar a trabalhar aqui"
const {open} = require('sqlite')

// Passo 3: Criar a função para criar o banco de dados
const criarBanco = async () => {

    // Diz o nome do0 arquivo. Se o Node não encontrar o database.db, ele cria o arquivo na hora
    const db = await open ({
       filename: './database.db',
       driver: sqlite3.Database
    })

    await db.exec(`
        CREATE TABLE IF NOT EXISTS usuarios(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            email TEXT
        )

        `)
        console.log("Banco de dados e tabela prontos!")
}  

criarBanco()