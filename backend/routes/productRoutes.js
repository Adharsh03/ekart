const {getAll, getById, getLimit} = require("../controllers/productController");
const express = require('express');
const router = express.Router();


router.get('/allproduct',getAll);
router.get('/product',getLimit);
router.get('/product/:id',getById);


module.exports = router;