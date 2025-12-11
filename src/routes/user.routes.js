const express = require("express");
const controller = require("../controllers/users.controller");

//EXPORTAMOS LA FUNCIÓN DE AUTENTICACIÓN
const { authenticate } = require("../middlewares/auth.middleware");

const router = express.Router();

//A TODAS LAS RUTAS DEFINIMOS LA AUTENTICACIÓN
router.use(authenticate);

router.get("/", controller.findAll);
router.get("/:id", controller.findById);
router.post("/", controller.addUser);
router.put("/:id", controller.updateUser);

module.exports = router;
