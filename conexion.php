CONEXION.PHP 
<?php
/**
 * @author David Lorenzo Vazquez
 * @author Ozem Ezbai Juarez Perez
 * @author Ailin Alejandra Hernandez Pacheco
 * @author Alexander Pablo Sanches
 *
 * @param string $host: Servidor donde se aloja la base de datos.
 * @param string $usuario: Usuario de acceso a la base de datos.
 * @param string $password: Contraseña del usuario de la base de datos.
 * @param string $baseDatos: Nombre de la base de datos a utilizar.
 * @return mysqli: Objeto de conexión activa configurado en utf8mb4.
 */

// Convención [1. Nombres significativos]: función con nombre claro y parámetros claros
function conectarBaseDatos(
    string $host = "localhost",
    string $usuario = "root",
    string $password = "",
    string $baseDatos = "bdsaludmental"
): mysqli {
    // Convención [2. Indentación y 5. Guía de estilo]: sangria de dos espacios, estructura limpia con espacios y llaves alineadas
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

    try {
        $conexion = new mysqli($host, $usuario, $password, $baseDatos);
        $conexion->set_charset("utf8mb4");
        return $conexion;
    } catch (mysqli_sql_exception $e) {
        die("Error de conexión con la base de datos: " . $e->getMessage());
    }
}

// Convención [3. Uso de mayúsculas]: variable en camelCase
$conexion = conectarBaseDatos();