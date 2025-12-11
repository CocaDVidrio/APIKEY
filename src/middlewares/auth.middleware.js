//DEFINIMOS LA CONTRASEÑA
const API_KEY_SECRETA = "12345";

//EXPORTAMOS LA FUNCIÓN DE AUTENTICACIÓN
exports.authenticate = (req, res, next) => {
  //OBTENEMOS LA CLAVE ESCRITA DESDE LOS HEADERS O DESDE EL URL
  const apiKey = req.headers["x-api-key"] || req.query.api_key;

  //CONDICIONAL PARA COMPARAR LA CLAVE ENTREGADA CON LA DEFINIDA
  if (apiKey === API_KEY_SECRETA) {
    //SI ES CORRECTA CONTINUAMOS CON LA ENTREGA DE LA API
    next();
  } else {
    //SI ES INCORRECTA ARROJAMOS EL ERROR DE ACCESO.
    res.status(401).json({
      message: "Acceso no autorizado. Se requiere una API Key válida.",
      code: 401,
    });
  }
};
