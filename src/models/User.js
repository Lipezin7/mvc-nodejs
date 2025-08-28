const { pool } = require('../config/database')
const bcrypt = require('bcryptjs');


class User {
    constructor(data = {}) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
        this.age = data.age;
        this.created_at = data_created_at;
        this.update_at = data.update_at;
    }

    static async findAll(limit = 50, offset = 0){
        try{
            const[rows] = await pool.execute(
                'SELECT id, name, age, created_at, updated_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET?',
                [limit, offset]
            );
            return rows.map(row => newUser(row));
        }catch(err){
            throw new Error(`Erro ao buscar usuários: ${error.message}`);
        }
    }
}