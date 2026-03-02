import { Request, Response, NextFunction } from "express";
import categoriaModel from "../models/categoria.model";


const categoriaController = {
    inserir: async (req: Request, res: Response) => {
        try {
            let { descricaoCategoria } = req.body;
            descricaoCategoria = String(descricaoCategoria);

            if (!descricaoCategoria || typeof (descricaoCategoria) != 'string') {
                return res.status(400).json({ message: 'A descrição é obrigatória.' });
            }

            const insertId = await categoriaModel.insert(descricaoCategoria);

            res.status(201).json({
                message: 'Categoria inserida com sucesso!',
                id: insertId
            });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
    buscar: async (req: Request, res: Response) => {
        try {
            const { descricaoCategoria, id } = req.body;


            if (!descricaoCategoria && !id) {
                const result = await categoriaModel.select('', undefined);
                if (result.length == 0) {
                    return res.status(200).json({ message: 'Não há nenhuma categoria cadastrada no banco de dados.' })
                }
                return res.status(200).json({ message: 'Requisição bem sucedida', data: result });
            }

            if (!descricaoCategoria && id || descricaoCategoria && id) {
                const result = await categoriaModel.select('', id)
                if (result.length == 0) {
                    return res.status(200).json({ message: 'Não há nenhuma categoria com esse id.' })
                }
                return res.status(200).json({ message: 'Requisição bem sucedida', data: result })
            }


            const result = await categoriaModel.select(descricaoCategoria, undefined);
            if (result.length == 0) {
                return res.status(200).json({ message: 'Não há nenhuma categoria com essa descrição.' })
            }

            res.status(200).json({ message: 'Requisição bem sucedida', data: result });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
    alterar: async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const { descricaoCategoria } = req.body;

            if (!id || id <= 0 || !descricaoCategoria || descricaoCategoria.lenght < 3) {
                return res.status(400).json({ message: 'A descrição e o id são obrigatórios.' });
            }

            const result = await categoriaModel.update(id, descricaoCategoria);

            res.status(200).json({message: `Categoria atualizada com sucesso!`});
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
    excluir: async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);

            if (!id || id <= 0) {
                return res.status(400).json({ message: 'O id é obrigatório.' });
            }
            const result = await categoriaModel.delete(id);

            res.status(200).json({
                message: 'Categoria excluida com sucesso!',
            });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
}

export default categoriaController;