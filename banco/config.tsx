import * as SQLite from 'expo-sqlite';

async function openDatabase() {
    try {
        //abre ou cria o banco de dados ne bb rs
        const db = await SQLite.openDatabaseAsync('dsbanco.db'); //isso daqui serve para abrir o banco de dados
        console.log("Banco criado ou aberto com sucesso");
        return db;
    } catch (error) {
        console.error("Failed to open database:", error);
        throw error;
    }
}

// criar a tabela se nao existir
async function createTableUsuario(db: SQLite.SQLiteDatabase) {
    try {
        await db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS TB_USUARIO (
                ID_US INTEGER PRIMARY KEY AUTOINCREMENT,
                NOME_US VARCHAR(100) UNIQUE,
                EMAIL_US VARCHAR(100) UNIQUE);`
        );
        console.log("Tabela USUARIO criada com sucesso");

    } catch (error) {
        console.log("Erro ao criar tabela USUARIO:", error);
    }
}

async function createTableHexatombe(db: SQLite.SQLiteDatabase) {
    try {
        await db.execAsync(`
            CREATE TABLE IF NOT EXISTS TB_HEXATOMBE (
                ID_HEXA INTEGER PRIMARY KEY AUTOINCREMENT,
                NOME_PLAYER VARCHAR(100) UNIQUE,
                IMG_PLAYER VARCHAR(100) UNIQUE
            );
        `);
        console.log("Tabela HEXATOMBE criada com sucesso");

    } catch (error) {
        console.log("Erro ao criar tabela HEXATOMBE:", error);
    }
}

async function insertUsuario(db: SQLite.SQLiteDatabase, nome: string, email: string) {
    try {
        const result = await db.runAsync(`INSERT INTO TB_USUARIO (NOME_US, EMAIL_US) VALUES (?,?)`, nome, email);
        console.log("Cadastro realizado com sucesso");
    } catch (error) {
        console.log("Erro ao inserir usuario:", error);
    }
}

async function insertHexatombe(db: SQLite.SQLiteDatabase, nome: string, img: string) {
    try {
        const result = await db.runAsync(`INSERT INTO TB_HEXATOMBE (NOME_PLAYER, IMG_PLAYER) VALUES (?,?)`, nome, img);
        console.log("Cadastro realizado com sucesso");
    } catch (error) {
        console.log("Erro ao inserir hexatombe:", error);
    }
}

async function getUsuario(db: SQLite.SQLiteDatabase): Promise<any[]> {
    try {
        const allRows = await db.getAllAsync('SELECT * FROM TB_USUARIO');
        for (const row of allRows) { //pega tudo o que esta dentro e comverte para uma linha nao indexada
           // console.log(row.ID_US ,row.NOME_US, row.EMAIL_US);
        }       
        return allRows;
    }
    catch (error) {
        console.log("Erro ao exibir todos os usuarios:", error);
        return [];
    }
}

async function getHexatombe(db: SQLite.SQLiteDatabase): Promise<any[]> {
    try {
        const allRows = await db.getAllAsync('SELECT * FROM TB_HEXATOMBE');
        for (const row of allRows) { //pega tudo o que esta dentro e comverte para uma linha nao indexada
            //console.log(row.ID_HEXA ,row.NOME_PLAYER, row.IMG_PLAYER);
        }
         return allRows;
    }
    catch (error) {
        console.log("Erro ao exibir todos os HEXATOMBE:", error);
        return []; 
    }
}

async function deleteUsuario(db:SQLite.SQLiteDatabase, id: number) {
    try {
        await db.runAsync(`DELETE FROM TB_USUARIO WHERE ID_US = ?`, id);
        console.log("Todos os usuarios foram deletados com sucesso");
    } catch (error) {
        console.log("Erro ao deletar usuarios:", error);
    }
    
}

async function deleteAllUsuario(db: SQLite.SQLiteDatabase) {
  try {
    await db.runAsync("DELETE FROM TB_USUARIO");

    console.log("Todos os registros de TB_USUARIO foram apagados!");
  } catch (error) {
    console.log("Erro ao apagar todos:", error);
  }
}

async function deleteHexatombe(db:SQLite.SQLiteDatabase, id: number) {
    try {
        await db.runAsync(`DELETE FROM TB_HEXATOMBE WHERE ID_HEXA = ?`, id);
        console.log("Todos os usuarios foram deletados com sucesso");
    } catch (error) {
        console.log("Erro ao deletar hexatombe:", error);
    }
    
}

async function deleteAllHexatombe(db: SQLite.SQLiteDatabase) {
  try {
    await db.runAsync("DELETE FROM TB_HEXATOMBE");

    console.log("Todos os registros de TB_HEXATOMBE foram apagados!");
  } catch (error) {
    console.log("Erro ao apagar todos:", error);
  }
}

async function insertDefaultHexatombe(db: SQLite.SQLiteDatabase) {

        console.log("Inserindo registros padrões...");

        await insertHexatombe(db, "Dalmo Magno (Colosso)", "dalmo.webp");
        await insertHexatombe(db, "Jae-Yoon (X)", "jae.webp");
        await insertHexatombe(db, "Jonas Aguiar", "aguiar.webp");
        await insertHexatombe(db, "Kemi", "kemi.webp");
        await insertHexatombe(db, "Labirinto", "labirinto.webp");

        console.log("Registros padrões inseridos!");
}


async function insertDefaultUsuarios(db: SQLite.SQLiteDatabase) {

        console.log("Inserindo registros padrões...");

        await insertUsuario(db, "Brenda Natalya", "brenda@gmail.com");
        await insertUsuario(db, "Malu Barros", "malu@icloud.com");
        await insertUsuario(db, "Iris Pires", "pires@hotmail.com");
        await insertUsuario(db, "Rafael Lange", "cellbitos@twitch.com");
        await insertUsuario(db, "Gabriela Cattuzzo", "bagistreamer@gmail.com");

        console.log("Registros padrões inseridos!");
}

async function dropTables(db: SQLite.SQLiteDatabase) {
    try {
        await db.execAsync(`
            DROP TABLE IF EXISTS TB_USUARIO;
            DROP TABLE IF EXISTS TB_HEXATOMBE;
        `);

        console.log("Tabelas apagadas com sucesso!");
    } catch (error) {
        console.log("Erro ao apagar tabelas:", error);
    }
}

//fazer o update
export { openDatabase, createTableUsuario, createTableHexatombe, insertUsuario, insertHexatombe, getUsuario, getHexatombe, deleteUsuario, deleteHexatombe, deleteAllHexatombe, deleteAllUsuario, insertDefaultHexatombe, insertDefaultUsuarios, dropTables}; //ta exportando ne