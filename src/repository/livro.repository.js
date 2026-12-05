
import db from "../config/Database.js";

db.run(`
  CREATE TABLE IF NOT EXISTS livro (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL UNIQUE,
    autor TEXT NOT NULL,
    genero TEXT NOT NULL,
    editora TEXT NOT NULL
  )
`);

function createLivrorepository(novolivro) {
  return new Promise((resolve, reject) => {
   
    const { titulo, autor, genero, editora } = novolivro;

    db.run(
      `INSERT INTO livro (titulo, autor, genero, editora) VALUES (?,?,?,?)`,
      [titulo, autor, genero, editora],
      (err) => {
        if (err) {
          reject(err); 

        } else {
          resolve(novolivro); 
        }
      }
    );
  });
}

function readALLlivrorepository() {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM livro`, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows); 
      }
    });
  });
}

function deletelivrorepository(id) {
    
    return new Promise((resolve, reject) => {
        db.run(
            "DELETE FROM livro WHERE id = ?", 
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                   
                    resolve({
                        message: "livro excluido com sucesso!"
                    });
                }
            }
        );
    });
}

function updateLivrorepository(id, livroAlterado) {
    return new Promise((resolve, reject) => {
        const { titulo,
          autor,
          genero,
          editora
        } = livroAlterado;

        db.run(
            `update livro
            SET titulo = ?,
                autor = ?,
                genero = ?,
                editora = ?
            where id = ?`,
            [titulo, autor, genero, editora, id],
             (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve
                  (livroAlterado);
                }
            }
        );
    });
}

export default {
  createLivrorepository,
  readALLlivrorepository,
  deletelivrorepository,
  updateLivrorepository
};