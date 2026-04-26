const adminMiddleware = (req, res, next) => {
    try{
        const user = req.user 

        if(!user){
            return res.status(400).json({message: "Not auth"})
        }

        if(user.role !== 'admin'){
            return res.status(400).json({message: "You dont admin"})
        }

        next()
    }catch(error){
        return res.status(400).json({message: "Error"})
    }
}

module.exports = adminMiddleware