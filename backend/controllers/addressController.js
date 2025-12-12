const pool = require('../config/db');

const addAddress = async(req,res) => {
    const userId = req.user.id;
    const {name, phone,pincode,address,city, state} = req.body;
    try{
        const result = await pool.query("INSERT INTO address(user_id,namee,phone_number,line1,city,states,pincode) VALUES($1,$2,$3,$4,$5,$6,$7)",[userId, name, phone, address, city, state, pincode]);

        return res.json({message: "Successfully added"});
        
    }catch(err){
        res.status(500).json({message:"address not added"});
    }
}

const getAddress = async(req, res) => {
    const userId = req.user.id;

    try{
        const data = await pool.query("SELECT namee,phone_number,line1,city,states,pincode from address where user_id=$1",[userId]);
        res.json(data.rows);
    }catch(err){
        console.log(err);
    }
}

module.exports = {addAddress, getAddress};