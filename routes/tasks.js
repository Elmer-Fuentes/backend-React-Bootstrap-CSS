var express = require('express');
var router = express.Router();
var Task = require('../models/task'); // Importa el modelo nativo directamente

// GET: /getTasks - Obtener todas las tareas de MongoDB
router.get('/getTasks', async function(req, res, next) {
    try {
        let response = await Task.find({});
        return res.status(200).json(response);
    } catch (err) {
        return res.status(500).json({
            error: err.message || "Error fetching tasks"
        });
    }
});

// POST: /addTask - Insertar una tarea en MongoDB con todos sus atributos
router.post('/addTask', async function(req, res, next) {
    if (req.body && req.body.name && req.body.description && req.body.duedate) {
        try {
            req.body.duedate = new Date(req.body.duedate);

            let task = new Task(req.body);
            let response = await task.save(); // Guarda en MongoDB y genera el _id nativo
            
            return res.status(200).json(response);
        } catch (err) {
            return res.status(500).json({
                error: err.message || "Error saving task"
            });
        }
    } else {
        return res.status(400).json({
            error: "Missing required fields: name, description, duedate"
        });
    }
});

// DELETE: /removeTask/:id - Eliminar una tarea por su ID nativo de MongoDB
router.delete('/removeTask/:id', async function(req, res, next) {
    if (req.params && req.params.id) {
        let id = req.params.id;
        try {
            await Task.findByIdAndDelete(id); // Borra usando el _id alfanumérico
            return res.status(200).json({
                message: "Task removed successfully"
            });
        } catch (err) {
            return res.status(500).json({
                error: err.message || "Error removing task"
            });
        }
    } else {
        return res.status(400).json({
            error: "Missing required fields: id"
        });
    }
});

module.exports = router;