import {Router} from "express";
import categoriaController from "../controllers/categoria.controller";

const categoriaRoutes= Router();

categoriaRoutes.get('/categorias', categoriaController.buscar);
categoriaRoutes.post('/categorias', categoriaController.inserir);
categoriaRoutes.put('/categorias', categoriaController.alterar);
categoriaRoutes.delete('/categorias/:id', categoriaController.excluir);

export default categoriaRoutes;