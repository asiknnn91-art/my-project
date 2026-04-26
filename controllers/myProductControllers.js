const pool = require("../db");
const { Router } = require("express");

class myProductControllers {
    async myProduct (req, res){
        try{
            const user = req.user

            const product = await pool.query(
                "SELECT * FROM product WHERE user_id = $1",
                [user.id]
            )
            
            if(product.rows.length === 0){
                return res.status(400).json({message: "You dont sell product"})
            }

            res.json({Your_product: product.rows})

        }catch(error){
            return res.status(400).json({message: "Error"})
        }
    }
}

module.exports = new myProductControllers()