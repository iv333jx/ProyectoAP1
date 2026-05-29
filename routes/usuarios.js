const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        mensaje: 'Lista de usuarios'
    });
});

router.post('/', (req, res) => {
    res.json({
        mensaje: 'Usuario creado'
    });
});

module.exports = router;