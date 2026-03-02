import { Request, Response } from "express";
import produtoModel, { Produto } from "../models/produto.model";

const produtoController = {
    criar: async (req: Request, res: Response) => {
        try {
            let { nomeProduto, preco, idCategoria } = req.body;

            nomeProduto = String(nomeProduto);
            preco = Number(preco);
            idCategoria = Number(idCategoria);

            if (
                !nomeProduto ||
                nomeProduto.length < 3 ||
                typeof nomeProduto !== "string" ||
                isNaN(preco) ||
                preco <= 0 ||
                isNaN(idCategoria) ||
                idCategoria <= 0
            ) {
                return res.status(400).json({
                    message: 'Verifique os dados e tente novamente.'
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: 'Arquivo de imagem não enviado.'
                });
            }

            const caminhoImagem = `src/uploads/images/${req.file.filename}`;

            const result = await produtoModel.insert(
                idCategoria,
                nomeProduto,
                preco,
                caminhoImagem
            );

            return res.status(201).json({
                message: 'Registro inserido com sucesso.',
                produto: result,
                file: {
                    filename: req.file.filename,
                    size: req.file.size,
                    mimetype: req.file.mimetype,
                }
            });

        } catch (error: any) {
            console.error(error);
            return res.status(500).json({
                message: 'Ocorreu um erro no servidor da aplicação.',
                errorMessage: error.message
            });
        }
    },
    listar: async (req: Request, res: Response) => {
        try {
            const { nomeProduto, id } = req.body;
            console.log(id);
            console.log(nomeProduto)
            if (!nomeProduto && !id) {
                const result = await produtoModel.select('', undefined);
                if (result.length == 0) {
                    return res.status(200).json({ message: 'Não há nenhum produto cadastrado no banco de dados.' })
                }
                return res.status(200).json({ message: 'Requisição bem sucedida', data: result });
            }


            if (!nomeProduto && id || nomeProduto && id) {
                const result = await produtoModel.select('', id)
                if(result.length == 0) {
                    return res.status(200).json({message: "Não há nenhum produto cadastrado com esse id."})
                }
                return res.status(200).json({ message: 'Requisição bem sucedida', data: result })
            }


            const result = await produtoModel.select(nomeProduto, undefined);
            if(result.length == 0) {
                return res.status(200).json({message: "Não há nenhum produto cadastrado com esse nome."})
            }
            res.status(201).json({
                message: 'Requisição bem sucedida',
                data: result
            });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
    deletar: async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);

            if (!id || id <= 0) {
                return res.status(400).json({ message: 'O id é obrigatório.' });
            }
            const result = await produtoModel.delete(id);

            res.status(201).json({
                message: 'Produto inserido com sucesso!',
            });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', error: error.message })
        }
    },
    atualizar: async (req: Request, res: Response) => {
        try {
            let id = Number(req.params.id);
            let { nomeProduto, preco, idCategoria } = req.body;

            const produtoAtual: Produto[] = await produtoModel.select('', idCategoria);

            if (produtoAtual.length == 0) {
                return res.status(404).json({ message: 'Produto não encontrado.' });
            }

            const produto = produtoAtual[0]

            nomeProduto = nomeProduto !== undefined ? String(nomeProduto).trim() : produto.nomeProduto
            preco = preco !== undefined ? Number(preco) : produto.valorProduto
            idCategoria = idCategoria !== undefined ? Number(idCategoria) : produto.idCategoria

            const produtoAtualizado = await produtoModel.update(id, nomeProduto, idCategoria, preco);

            return res.status(200).json({
                message: 'Produto atualizado com sucesso!',
                data: produtoAtualizado
            });

        } catch (error: any) {
            console.error(error);
            res.status(500).json({
                message: 'Erro interno no servidor.',
                error: error.message
            });
        }
    }
}

export default produtoController;