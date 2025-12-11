Este apartado del proyecto consiste en la implementación de un sistema de autenticación básico mediante una API Key, dentro de una API REST desarrollada con Node.js y Express. 
La finalidad de este mecanismo es restringir el acceso a las rutas que manejan las operaciones 
CRUD de productos, de manera que solo los usuarios que posean la clave correcta puedan interactuar con los recursos del servidor. 
Con esta práctica se refuerza la seguridad y se comprende cómo Express permite 
interceptar y validar peticiones antes de que lleguen al controlador, 
consolidando el uso de middlewares.
Desarrollo del Middleware authenticate
Para lograr la autenticación, se creó un archivo independiente dentro de la carpeta middlewares, denominado auth.middleware.js.
Clave Secreta: En este archivo se define una constante llamada API_KEY_SECRETA, la cual almacena la clave que el servidor reconocerá como válida. 
(En un entorno de producción, esta clave debería ser manejada como una variable de entorno, pero se dejó fija en el código para propósitos de práctica).

Función authenticate: A continuación, se desarrolló la función authenticate, que actúa como un filtro intermedio entre el cliente 
y las rutas protegidas. Express ejecuta automáticamente esta función cada vez que una solicitud intenta acceder a dichas rutas.

Lógica de Validación de la API Key
Dentro de la función authenticate, se realiza el siguiente flujo de validación:
Captura de la Clave: Se obtiene la clave enviada por el cliente a través de dos posibles medios:
El encabezado HTTP x-api-key.
El parámetro de consulta en la URL (?api_key=12345). Esto se logra utilizando req.headers["x-api-key"] y 
req.query.api_key, propiedades que Express agrega al objeto req para facilitar el acceso a los datos de la solicitud.

Comparación y Flujo: Una vez capturada la clave (clientKey), se compara con la constante API_KEY_SECRETA.
Si ambas coinciden, se ejecuta la función next(), lo que permite que la petición continúe hacia el controlador correspondiente (la capa de la lógica de negocio).
En caso de no coincidir o si la clave está ausente, el middleware detiene el flujo y devuelve una respuesta JSON con un mensaje de error y el código HTTP 401 
(No autorizado), indicando que se requiere una API Key válida para continuar.

Integración con Rutas Protegidas
El middleware se integró en el archivo de rutas product.routes.js (asumiendo que este maneja los 
productos), donde se importó la función authenticate y se aplicó utilizando router.use(authenticate).
Esto hace que todas las rutas definidas después de esa línea (por ejemplo, /api/products o /api/products/:id) requieran la clave para poder acceder. 
Así, operaciones CRUD como obtener, crear o modificar productos quedan protegidas, permitiendo el acceso únicamente a quien conozca la clave configurada.

Conclusión de la Implementación
En conjunto, esta implementación permitió comprender el papel fundamental de los middlewares en Express como componentes que se ejecutan antes de llegar al controlador, 
procesando, filtrando o validando la información entrante. Además, demostró cómo un mecanismo sencillo como una 
API Key puede servir como método de autenticación eficaz en entornos de desarrollo o pruebas, garantizando un control básico pero funcional sobre el acceso a la API.
