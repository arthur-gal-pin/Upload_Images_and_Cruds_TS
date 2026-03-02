import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '../config/db';

export interface Produto extends RowDataPacket {
    idProduto: number;
    nomeProduto: string;
    idCategoria: number;
    valor: number;
    vinculoImagem: string;
}

const produtoModel = {
    insert: async (idCategoria: number, nomeProduto: string, valor: number, vinculoImagem: string): Promise<number> => {
        const sql = 'INSERT INTO produto (nomeProduto, idCategoria, valor, vinculoImagem) VALUES (?, ?, ?, ?)';
        const values = [nomeProduto, idCategoria, valor, vinculoImagem];
        const [result] = await pool.execute<ResultSetHeader>(sql, values);
        return result.insertId;
    },

    select: async (pNomeProduto?: string, id?: number): Promise<Produto[]> => {
        let sql = 'SELECT * FROM produto WHERE 1=1';
        const values: any[] = [];

        if (id) {
            sql += ' AND idProduto = ?';
            values.push(id);
        }
        if (pNomeProduto) {
            sql += ' AND nomeProduto LIKE ?';
            values.push(`%${pNomeProduto}%`);
        }

        const [rows] = await pool.execute<Produto[]>(sql, values);
        return rows;
    },

    update: async (id: number, pNomeProduto: string, pIdCategoria: number, pValor: number): Promise<boolean> => {
        const sql = 'UPDATE produto SET nomeProduto = ?, idCategoria = ?, valor=?, vinculoImagem=? WHERE idProduto = ?';
        const values : any[] = [pNomeProduto, pIdCategoria, pValor, id];
        const [result] = await pool.execute<ResultSetHeader>(sql, values);
        return result.affectedRows > 0;
    },

    delete: async (id: number): Promise<boolean> => {
        const sql = 'DELETE FROM produto WHERE idProduto = ?';
        const [result] = await pool.execute<ResultSetHeader>(sql, [id]);
        return result.affectedRows > 0;
    }
};

export default produtoModel;