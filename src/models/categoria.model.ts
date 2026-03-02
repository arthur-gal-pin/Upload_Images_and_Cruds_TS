import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '../config/db';

export interface Categoria extends RowDataPacket {
    idCategoria: number;
    descricaoCategoria: string;
}

const categoriaModel = {
    insert: async (pDescricao: string): Promise<number> => {
        const sql = 'INSERT INTO categoria (descricaoCategoria) VALUES (?)';
        const [result] = await pool.execute<ResultSetHeader>(sql, [pDescricao]);
        return result.insertId;
    },

    select: async (pDescricao?: string, id?: number): Promise<Categoria[]> => {
        let sql = 'SELECT * FROM categoria WHERE 1=1';
        const values: any[] = [];

        if (id) {
            sql += ' AND idCategoria = ?';
            values.push(id);
        }
        if (pDescricao) {
            sql += ' AND descricaoCategoria LIKE ?';
            values.push(`%${pDescricao}%`);
        }

        const [rows] = await pool.execute<Categoria[]>(sql, values);
        return rows;
    },

    update: async (id: number, pDescricao: string): Promise<boolean> => {
        const sql = 'UPDATE categoria SET descricaoCategoria = ? WHERE idCategoria = ?';
        const [result] = await pool.execute<ResultSetHeader>(sql, [pDescricao, id]);
        return result.affectedRows > 0;
    },

    delete: async (id: number): Promise<boolean> => {
        const sql = 'DELETE FROM categoria WHERE idCategoria = ?';
        const [result] = await pool.execute<ResultSetHeader>(sql, [id]);
        return result.affectedRows > 0;
    }
};

export default categoriaModel;