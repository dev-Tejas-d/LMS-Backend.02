import jwt from "jsonwebtoken";

const jwtAuth = (req, res, next)=>{
    const header = req.headers;
    if(!header){
        return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = header.authorization;

  
    if(!token){
        return res.status(401).json({ message: "Token missing" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    }catch(err){
        console.error(err.message);
        return res.status(401).json({ message: "Invalid token" });
    }
}

export default jwtAuth;