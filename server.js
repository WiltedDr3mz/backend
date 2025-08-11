const app = require("./src/app"); // Ruta del archivo app
require("dotenv").config();

const PORT = process.env.PORT || 3000; // Puerto donde trabajara el proyecto

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
