const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        mensaje: 'Lista de productos'
    });
});

router.post('/', (req, res) => {
    res.json({
        mensaje: 'Producto creado'
    });
});

module.exports = router;