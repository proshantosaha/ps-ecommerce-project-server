const express = require ("express")
const { createNewProducts, getAllProducts, getSingleProducts, updateProductById, deleteProductById } = require("./product.controller");
const varifyToken = require("../middleware/verifyToken");
const verifyAdmin = require("../middleware/verifyAdmin");
const router = express.Router()

// create a product (only admin)
router.post("/create-product",varifyToken,verifyAdmin,createNewProducts)


router.get("/",getAllProducts);

router.get("/:id",getSingleProducts);


router.put("/update-product/:id",varifyToken,verifyAdmin,updateProductById);
router.delete("/:id",varifyToken,verifyAdmin,deleteProductById);





module.exports = router 


