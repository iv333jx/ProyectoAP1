const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        mensaje: 'Lista de ventas'
    });
});

router.post('/', (req, res) => {
    res.json({
        mensaje: 'Venta registrada'
    });
});

module.exports = router;