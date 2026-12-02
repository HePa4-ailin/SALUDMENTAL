<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$host = "localhost";
$usuario = "root";
$password = "";
$bd = "bdsaludmental";

try {
    $conexion = new mysqli($host, $usuario, $password, $bd);
    $conexion->set_charset("utf8mb4");
} catch (mysqli_sql_exception $e) {
    die("Error de conexión con la base de datos: " . $e->getMessage());
}