require("dotenv").config()
const jwt = require("jsonwebtoken")

const AuthMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization
    
    if (!authHeader) {
        return res.status(401).json({ message: "Token not found" });
    }

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Invalid token format" });
    }

    const token = authHeader.split(" ")[1]

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded
        
        next()
    }catch(error){
        return res.status(400).json({message: "Error"})
    }
}

module.exports = AuthMiddleware