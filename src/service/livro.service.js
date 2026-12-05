
import livrorepository from "../repository/livro.repository.js";

async function createLivroservice(novolivro) {
  const livroSalvo = await livrorepository.createLivrorepository(novolivro);

  if (!livroSalvo) {
    throw new Error("Erro ao criar novo livro!");
  }

  return livroSalvo;
}

async function readALLlivroservice() {
  const livros = await livrorepository.readALLlivrorepository();
  return livros;
}

async function deletelivroservice(id) {
    
    const mensagemRetorno = await livrorepository.deletelivrorepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar livro!");
    }

    return mensagemRetorno; 
}

async function updateLivroservice(id, livroAlterado) {

    const livroRetorno = await livrorepository.updateLivrorepository(id, livroAlterado);

    if (!livroRetorno) {
        throw new Error("Erro ao atualizar o livro!");
    }

    return livroRetorno;
}

export default {
  createLivroservice,
  readALLlivroservice,
  deletelivroservice,
  updateLivroservice

};