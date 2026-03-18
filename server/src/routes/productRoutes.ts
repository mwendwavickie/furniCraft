import express from 'express';

const router = express.Router();

//@route GET/api/products

router.get('/', (req, res) => {
    res.send('Get all products')
});

router.get('/:id', (req, res) => {
    res.send(`${req.params.id} product details`)
});

router.get('/featured', (req, res) => {
    res.send('get featured products')
});

router.get('/category/:category', (req, res) => {
    res.send(`get products in category ${req.params.category}`)
});

router.post('/', (req, res) => {
    res.send('Create a product')
});

router.put('/:id', (req, res) => {
    res.send(`Update product with id ${req.params.id}`)
});

export default router;