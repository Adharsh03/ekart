const pool = require('../config/db')

const addToCart = async (req, res) => {
  const { product_id, quantity } = req.body;
  const userId = req.user.id;
  try {
    let result = await pool.query(
      "SELECT cart_id from cart where user_id = $1",
      [userId]
    );

    let cartId;
    if (result.rows.length === 0) {
      result = await pool.query(
        "INSERT INTO cart (user_id) VALUES ($1) RETURNING cart_id ",
        [userId]
      );
    }

    cartId = result.rows[0].cart_id;

    const existing = await pool.query(
      "SELECT * from cart_items where cart_id = $1 and product_id = $2",
      [cartId, product_id]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        "UPDATE cart_items SET quantity = quantity + $1 where cart_id = $2 and product_id = $3",
        [quantity, cartId, product_id]
      );
    } else {
      await pool.query(
        "INSERT INTO cart_items (cart_id, product_id, quantity) values ($1,$2,$3)",
        [cartId, product_id, quantity]
      );
    }

    res.json({ message: "Added To Cart" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getCart = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query(
      `SELECT ci.cart_item_id, ci.product_id, ci.quantity, p.title, p.price, p.images from cart_items ci JOIN cart c ON ci.cart_id = c.cart_id JOIN products p ON ci.product_id=p.id where c.user_id=$1`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.log(err);
  }
};

const increaseCount = async (req,res) => {
  const {product_id} = req.body;
  const userId = req.user.id;
  try{
    const cart = await pool.query ("SELECT cart_id from cart where user_id = $1",[userId]);
    const cart_id = cart.rows[0].cart_id;
    await pool.query("UPDATE cart_items SET quantity=quantity+1 WHERE cart_id=$1 AND product_id=$2",[cart_id,product_id]);

    res.json({message: "Updated Quantity"});
  }catch(err){
    console.log(err);
  }
}


const decreaseCount = async(req,res) => {
  const {product_id} = req.body ;
  const userId = req.user.id;

  try{
    const cart = await pool.query("SELECT cart_id from cart where user_id = $1",[userId]);
    const cart_id = cart.rows[0].cart_id;
    
    await pool.query("UPDATE cart_items SET quantity=quantity-1 WHERE cart_id=$1 AND product_id=$2",[cart_id,product_id]);
    res.json({message:"Updated Qunatity"});
  }catch(err){
    console.log(err);
  }
}

const deleteProduct = async(req,res) => {
  const {product_id} =  req.body;
  const userId = req.user.id;
   
  try{
    const cart = await pool.query("SELECT cart_id from cart where user_id = $1",[userId]);
    const cart_id = cart.rows[0].cart_id;

    await pool.query("DELETE FROM cart_items WHERE cart_id=$1 AND product_id=$2",[cart_id,product_id]);
    res.json({message: "Deleted Successfully"});
  }catch(err){
    console.log(err);
  }
}

module.exports = { addToCart, getCart, increaseCount, decreaseCount, deleteProduct};
