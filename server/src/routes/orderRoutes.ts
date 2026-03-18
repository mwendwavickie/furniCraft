import express from 'express';

const router = express.Router();

// @route GET /api/orders
router.get('/', (req, res) => {
    res.send('Get all orders');
});

//@route GET /api/orders/:id
router.get('/:id', (req, res) => {
    res.send(`Get order details for order id ${req.params.id}`);
});

// @route POST /api/orders
router.post('/', (req, res) => {
    res.send('Create a new order');
});

export default router;
