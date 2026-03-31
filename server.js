const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// GET products
app.get("/api/products", (req, res) => {
    const data = fs.readFileSync("products.json");
    const products = JSON.parse(data);
    res.json(products);
});

// ADD product
app.post("/api/products", (req, res) => {
    const data = fs.readFileSync("products.json");
    const products = JSON.parse(data);

    const newProduct = {
        id: Date.now(),
        ...req.body
    };

    products.push(newProduct);

    fs.writeFileSync("products.json", JSON.stringify(products, null, 2));

    res.json(newProduct);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if(email === "admin@test.com" && password === "1234") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});