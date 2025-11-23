const verifyAdmin = (req,res,next)=>{
    if(req.role !== "admin"){
        return res.status(403).json({message: "unauthorized access denied!"})
    }

    next()
}



module.exports = verifyAdmin