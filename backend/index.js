const express = require('express');
const cors = require('cors')
const app = express();
const PORT = 5000;
const authRoutes = require('../backend/routes/authRoutes');
const productRoutes = require('../backend/routes/productRoutes');
const cartRoutes = require('../backend/routes/cartRoutes');
const addressRoutes = require('../backend/routes/addressRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.get("/", (req,res)=> {
    res.send("Backend Running");
});

app.use("/auth",authRoutes);
app.use("/",productRoutes);
app.use("/cart",authMiddleware,cartRoutes);
app.use('/address', authMiddleware,addressRoutes);
app.listen(PORT,()=>{
    console.log(`App is running at ${PORT}`);
});