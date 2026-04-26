const pool = require("../db");
const { Router } = require("express");

class addNewAdmin{
    async addNewAdmin (req, res){
    try{
        const {id} = req.params

        const user = await pool.query(
            "SELECT * FROM users WHERE id = $1",
            [id]
        )

        if(user.rows.length === 0){
            return res.status(400).json({message: "Not found user"})
        }

        const role = await pool.query(
            "UPDATE users SET role = $1 WHERE id = $2 RETURNING *",
            ['admin', id]
        )

        res.json({
            message: `This ${id} person new admin`,
            user: role.rows[0]
        })
    }catch(error){
        return res.status(400).json({message: "Error"})
    }
}
}

module.exports = new addNewAdmin()