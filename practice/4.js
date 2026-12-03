const express = require("express"); 
const app = express(); 
app.use(express.json()); 
 
function logger(req, res, next) { 
    console.log("Method:", req.method); 
    console.log("URL:", req.url); 
    next(); 
} 
 
app.use(logger); 
 
let products = [ 
    {   id: 1,name: "Laptop",price: 55000}, 
    {   id: 2,name: "Mouse",price: 800}]; 
 
app.get("/products", (req, res) => { 
    res.status(200).json({ 
        success: true, 
        message: "Products retrieved successfully", 
        data: products 
    }); 
}); 
 
app.post("/products", (req, res) => { 
    const { name, price } = req.body; 
    if (!name) { 
        return res.status(400).json({
                     success: false, 
            message: "Product name is required" 
        }); 
    } 
    if (price <= 0) { 
        return res.status(400).json({ 
            success: false, 
            message: "Product price must be greater than 0" 
        }); 
    } 
    const newProduct = { 
        id: products.length + 1, 
        name: name, 
        price: price 
    }; 
    products.push(newProduct); 
    return res.status(201).json({ 
        success: true, 
        message: "Product added successfully", 
        data: newProduct 
    }); 
}); 
 
app.listen(3000, () =>
    { 
        console.log(`Server running at http://localhost:3000`); 
    });