var express = require('express');
var router = express.Router();
var Goal = require('../models/goal'); // Importa el modelo nativo directamente

// GET: /getGoals - Obtener todas las metas de MongoDB
router.get('/getGoals', async function(req, res, next) {
    try {
        let response = await Goal.find({});
        return res.status(200).json(response);
    } catch (err) {
        return res.status(500).json({
            error: err.message || "Error fetching goals"
        });
    }
});

// POST: /addGoal - Insertar una meta en MongoDB con todos sus atributos
router.post('/addGoal', async function(req, res, next) {
    if (req.body && req.body.name && req.body.description && req.body.duedate) {
        try {
            req.body.duedate = new Date(req.body.duedate);

            let goal = new Goal(req.body);
            let response = await goal.save(); // Guarda en MongoDB y genera el _id nativo
            
            return res.status(200).json(response);
        } catch (err) {
            return res.status(500).json({
                error: err.message || "Error saving goal"
            });
        }
    } else {
        return res.status(400).json({
            error: "Missing required fields: name, description, duedate"
        });
    }
});

// DELETE: /removeGoal/:id - Eliminar una meta por su ID nativo de MongoDB
router.delete('/removeGoal/:id', async function(req, res, next) {
    if (req.params && req.params.id) {
        let id = req.params.id;
        try {
            await Goal.findByIdAndDelete(id); // Borra usando el _id alfanumérico
            return res.status(200).json({
                message: "Goal removed successfully"
            });
        } catch (err) {
            return res.status(500).json({
                error: err.message || "Error removing goal"
            });
        }
    } else {
        return res.status(400).json({
            error: "Missing required fields: id"
        });
    }
});

module.exports = router;