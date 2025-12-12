const express = require('express');
const { addToCart, getCart, increaseCount, decreaseCount, deleteProduct, } = require('../controllers/cartController');
const router = express();

router.post("/add",addToCart);
router.get("/items",getCart);
router.put("/increasecount",increaseCount);
router.put("/decreasecount",decreaseCount);
router.delete("/deletepro",deleteProduct);

module.exports = router;
