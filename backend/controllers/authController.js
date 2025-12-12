const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const generateToken = require('../utils/generateToken');
const generateSessionToken = require('../utils/generateSessionToken');


const signup = async (req,res) => {
    const {name, email, password } = req.body;

    try{
        const exist =  await pool.query("SELECT email from users WHERE email=$1", [email]);

        if(exist.rowCount > 0){
            return res.status(500).json({message: "email already exist"});
        };

        const hashed = await bcrypt.hash(password,10);
        const sessionToken = generateSessionToken();

        const result = await pool.query("INSERT INTO users(name,email,password,session_token) VALUES($1,$2,$3,$4) RETURNING *",[name,email,hashed, sessionToken]);

        const user = result.rows[0];
        const jwtToken = generateToken(user, sessionToken);
        
        return res.json({
            message: "Successfully Created",
            token: jwtToken,
            user
        });

    }
    catch(err){
        console.log(err);
        res.status(500).json({error: "Server error"});
    }
}

const login = async (req,res) => {
    const {email, password} = req.body;

    try{
        const exist = await pool.query("SELECT * FROM users WHERE email=$1",[email]);

        if(exist.rowCount===0){
            return res.status(401).json({error: "Invalid Email"});
        };

        const user = exist.rows[0];
        console.log(user);
        const valid = await bcrypt.compare(password,user.password);
        if(!valid){
            return res.status(401).json({error: "Invalid Password"});
        };

        const sessionToken = generateSessionToken();

        await pool.query("UPDATE users SET session_token=$1 where id=$2",[sessionToken, user.id]);

        const jwtToken = generateToken(user, sessionToken);
        
        return res.json({
            message: "Login Successful",
            token: jwtToken,
            user
        })

    }catch(err){
        console.log(err);
        res.status(401).json({error: "Invalid Credentials"});
    }
}

module.exports = {signup, login};