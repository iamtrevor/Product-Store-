import express from 'express';
import {connectDB} from "./config/db.js";
import Product from "./models/product.js";


const app = express();

//allows us to accept JSON data the request
app.use(express.json());


app.post("/api/products", async (req, res) => {
    const product = req.body; //what the user sends

    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({success: false, message: 'Please provide all fields'});
    }

    //contains name, price and image
    const newProduct = new Product(product);

    try{
        await newProduct.save(); //saves the product to the database
        res.status(201).json({ success : true, data: newProduct });
    } catch (error){
        console.error("Error creating product", error.message);
        res.status(500).json({ success : false, message : "Server Error"});
    }

});


//delete end
app.delete("/api/products/:id", async (req, res) => {

    const {id} = req.params

    try{
        await Product.findByIdAndDelete(id);
    } catch (error){

    }
})


app.listen(5002, () => {
    connectDB();
    console.log('Server running on port 5002...');
});


//NSWW2V03RVK67FGR