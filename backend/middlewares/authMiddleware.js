const pool = require("../config/db");
const jwt = require('jsonwebtoken');

const secret_key = "MY_SUPER_SECRET_KEY_12345";

const authMiddleware = async (req,res,next) => {
    const token = req.headers.authorization?.split(" ")[1];
    
    if(!token){
        return res.status(401).json({error: "Token Missing"});
    };


    try{
        const decoded = jwt.verify(token,secret_key);

        const result = await pool.query("SELECT * from users WHERE id=$1 and email=$2", [decoded.id,decoded.email]);

        if(result.rowCount === 0){
            return res.status(401).json({error: "Invalid or Expired Token"});
        };

        

        req.user = result.rows[0];
        return next();
    }
    catch(err){
        console.log(err);
        res.status(401).json({error: "Expired Token"});
    };
}

module.exports = authMiddleware;

