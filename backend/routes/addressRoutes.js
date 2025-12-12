const express = require('express');
const { addAddress, getAddress } = require('../controllers/addressController');
const router = express();

router.post("/add", addAddress);
router.get("/getaddress",getAddress);
module.exports = router;