
import livroservice from "../service/livro.service.js";

async function createLivrocontroller(request, response) {
  const novolivro = request.body;
  try {
    const livroSalvo = await livroservice.createLivroservice(novolivro);
    response.status(201).send(livroSalvo); 
  } catch (error) {
    response.status(400).send(error.message); 
  }
}

async function readALLlivrocontroller(request, response) {
  try {
    const livros = await livroservice.readALLlivroservice();
    response.status(200).send(livros); 
    
  } catch (error) {
    response.status(500).send(error.message); 
  }
}

async function deletelivrocontroller(request, response) {
    
    const { id } = request.params;

    try {
        
        const retorno = await livroservice.deletelivroservice(id);
        response.status(200).send(retorno); 
    } catch (error) {
        response.status(400).send(error.message); 
    }
}

async function updateLivrocontroller(request, response) {
    const { id } = request.params;
    const livroAlterado = request.body;

    try {
        const livroRetorno = await livroservice.updateLivroservice(id, livroAlterado);

        response.status(200).send(livroRetorno);
    } catch (error) {
        response.status(400).send(error.message);
    }
}

export default {
  createLivrocontroller,
  readALLlivrocontroller,
  deletelivrocontroller,
  updateLivrocontroller

};