import livrocontroller from "../Controller/livro.controller.js";

import { Router } from "express";

const livroRouter = Router();

livroRouter.post("/livro", livrocontroller.createLivrocontroller);

livroRouter.get('/livro', livrocontroller.readALLlivrocontroller);

livroRouter.delete("/livro/:id", livrocontroller.deletelivrocontroller);

livroRouter.put("/livro/:id", livrocontroller.updateLivrocontroller);

export default livroRouter;