import express from "express";
import { addProduct, deleteProduct, getProducts, updateProduct } from "../controller/product.controller.js";


const router = express.Router();

router.post("/", addProduct);

//delete endpoint
router.delete("/:id", deleteProduct);

//get all products endpoint
router.get("/", getProducts);

//endpoint - update a specific product
router.put("/:id", updateProduct);


export default router;