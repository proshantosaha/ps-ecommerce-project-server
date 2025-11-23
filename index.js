const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose');
// const { MongoClient, ServerApiVersion } = require('mongodb');
const cookieParser = require('cookie-parser')
const bodyParser = require('body-parser');



require ('dotenv').config()
const app = express()
const port = process.env.PORT || 5000
app.use(cookieParser())

// middle waare

app.use(express.json())
app.use(cors({
  origin: ["http://localhost:5173","https://ps-ecommerce-project-client.vercel.app"],
  credentials: true,
}));

app.use(bodyParser.json())


main().then(()=>console.log("mogodb connected sucssfuly")
).catch(err => console.log(err));

// routes
const userRoutes = require("./src/users/user.route");
const productRoutes = require('./src/products/product.route');
const reviewsRoutes = require('./src/reviews/review.route');
const orderRoutes = require('./src/orders/order.route');
const statsRoutes = require('./src/stats/stats.route');
const UploadImage = require('./src/utils/UploadImage');


app.use('/api/auth', userRoutes)
app.use('/api/products', productRoutes)
app.use('/api/reviews', reviewsRoutes)
app.use('/api/orders', orderRoutes);
app.use("/api/stats", statsRoutes);




async function main() {
  await mongoose.connect(process.env.MONGODB_URL);
  app.get('/', (req, res) => {
  res.send('Hello mongodb!')
})


  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


app.post('/upload-image',  (req, res) => {
  UploadImage(req.body.image)
  .then((url) => res.send(url))
  .catch((error) => res.status(500).send(error));
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
