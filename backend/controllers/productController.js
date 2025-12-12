const pool = require("../config/db");

const getAll = async (req,res) => {
  try{
    const result = await pool.query("select * from products");
    res.json(result.rows);
  }catch(err){
    console.log("Error Fetching Products", err);
    res.status(500).json({error: "Failed to fetch the products"});
  }
};


const getLimit = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const result = await pool.query(
      "Select * from products LIMIT $1 OFFSET $2",
      [limit, offset]
    );
    const totalItems = await pool.query("SELECT COUNT(*) FROM products");
    res.json({
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems.rows[0].count / limit),
      data: result.rows,
    });
  } catch (err) {
    console.log("Error Fetching Products", err);
    res.status(500).json({ error: "Failed to fetch the products" });
  }
};

const getById = async (req, res) => {
  try {
    const result = await pool.query("select * from products where id=$1", [
      req.params.id,
    ]);
    res.json(result.rows);
  } catch (err) {
    console.log("Error Fetching Products", err);
    res.status(500).json({ error: "Failed to fetch the products" });
  }
};



module.exports = {getAll, getLimit, getById};
