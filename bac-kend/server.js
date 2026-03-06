const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'data', 'products.json');

const getProducts = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

app.get('/api/products', (req, res) => {
    let products = getProducts();
    const { search } = req.query;

    if (search) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(search.toLowerCase()) || 
            p.category.toLowerCase().includes(search.toLowerCase())
        );
    }
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const products = getProducts();
    const product = products.find(p => p.id === req.params.id);
    product ? res.json(product) : res.status(404).send('Not Found');
});

app.post('/api/products', (req, res) => {
    const products = getProducts();
    const newProduct = { id: Date.now().toString(), ...req.body };
    products.push(newProduct);
    fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2));
    res.status(201).json(newProduct);
});

app.listen(5000, () => console.log("Server running on port 5000"));