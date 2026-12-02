<?php
/**
 * @author David Lorenzo Vazquez
 * @author Ozem Ezbai Juarez Perez
 * @author Ailin Alejandra Hernandez Pacheco
 * @author Alexander Pablo Sanches
 * 
 * Vista "Acerca de" y formulario de registro voluntario para el estudio.
 *
 * Procesa el envío mediante método POST, valida los datos ingresados por el
 * participante y almacena el registro en la tabla `registros_estudio` usando
 * consultas preparadas de MySQLi.
 *
 * @package SaludMentalAdolescentes
 * @author  Equipo de Desarrollo
 * @version 1.1.0
 */

/** @var string Mensaje de retroalimentación mostrado al usuario tras enviar el formulario. */

$mensajeRegistro = "";

/** @var string Tipo de alerta visual ("exito" o "error"). */

$tipoMensaje = "";

// Valores conservados para repoblar el formulario si ocurre un error de validación
$nombre = "";
$gmail = "";
$sexo = "";
$edad = "";
$grupo = "";
$especialidad = "";

if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["enviar_registro"])) {
    $nombre = trim($_POST["nombre"] ?? "");
    $gmail = trim($_POST["gmail"] ?? "");
    $sexo = trim($_POST["sexo"] ?? "");
    $edad = trim($_POST["edad"] ?? "");
    $grupo = trim($_POST["grupo"] ?? "");
    $especialidad = trim($_POST["especialidad"] ?? "");

    $edadEntera = filter_var($edad, FILTER_VALIDATE_INT, [
        "options" => ["min_range" => 10, "max_range" => 99]
    ]);
    $correoValido = filter_var($gmail, FILTER_VALIDATE_EMAIL) !== false;

    $camposCompletos = (
        $nombre !== "" &&
        $correoValido &&
        $sexo !== "" &&
        $edadEntera !== false &&
        $grupo !== "" &&
        $especialidad !== ""
    );

    if ($camposCompletos) {
        require_once __DIR__ . "/conexion.php";

        try {
            /** @var mysqli_stmt $stmt Sentencia preparada para insertar el registro. */
            $stmt = $conexion->prepare(
                "INSERT INTO registros_estudio (nombre, gmail, sexo, edad, grupo, especialidad) VALUES (?, ?, ?, ?, ?, ?)"
            );
            $stmt->bind_param("sssiss", $nombre, $gmail, $sexo, $edadEntera, $grupo, $especialidad);
            $stmt->execute();
            $stmt->close();

            $mensajeRegistro = "¡Gracias por participar! Tu registro voluntario se guardó en la base de datos.";
            $tipoMensaje = "exito";

            // Limpia los campos tras un registro exitoso
            $nombre = $gmail = $sexo = $edad = $grupo = $especialidad = "";
        } catch (mysqli_sql_exception $e) {
            error_log("Error al guardar registro_estudio: " . $e->getMessage());
            $mensajeRegistro = "No se pudo guardar el registro en este momento. Inténtalo de nuevo más tarde.";
            $tipoMensaje = "error";
        }
    } else {
        $mensajeRegistro = "Verifica que todos los campos estén completos, el correo sea válido y la edad esté entre 10 y 99 años.";
        $tipoMensaje = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<!--
  Página informativa sobre el proyecto, sus objetivos, autores y formulario
  opcional de participación para el estudio estudiantil.
-->
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Acerca de - Salud Mental en Adolescentes</title>
    <link rel="stylesheet" href="styles.css?v=8">
</head>
<body>

    <!-- Barra de navegación principal -->
    <header class="navbar">
        <div class="logo-container">
            <img src="logo.png" alt="Logo del programa Salud Mental en Adolescentes" class="logo">
        </div>
        <h1 class="site-title">Salud Mental en Adolescentes</h1>
        <nav class="nav-links" aria-label="Navegación principal">
            <a href="index.php">Inicio</a>
            <a href="buscador.php">Buscador</a>
            <a href="acerca.php" class="active" aria-current="page">Acerca de</a>
        </nav>
    </header>

    <main class="acerca-container">

        <!-- Presentación general del programa -->
        <section class="card-box acerca-hero">
            <span class="etiqueta-destacada">Sobre el Proyecto</span>
            <h2>Acerca del Programa</h2>
            <p class="parrafo-extenso">
                Plataforma dedicada a la concientización y apoyo emocional estudiantil, diseñada para brindar orientación accesible, estrategias prácticas según el estado de ánimo y contactos de ayuda reales para adolescentes.
            </p>
            <div class="acerca-acciones">
                <a href="buscador.php" class="btn-principal">Ir al Buscador →</a>
                <a href="index.php" class="btn-secundario-link">Regresar al Inicio</a>
            </div>
        </section>

        <!-- Propósito y ejes principales -->
        <section class="card-box">
            <h2>Objetivo y Enfoque</h2>
            <div class="pilares-grid">
                <div class="pilar-item">
                    <strong>Prevención y Orientación</strong>
                    <p>Acercar información clara y confiable sobre salud mental, manejo emocional y bienestar cotidiano a jóvenes estudiantes.</p>
                </div>
                <div class="pilar-item">
                    <strong>Apoyo Oportuno</strong>
                    <p>Facilitar el acceso rápido a líneas de atención gratuita y profesional cuando una situación supera lo cotidiano.</p>
                </div>
            </div>
        </section>

        <!-- Créditos del equipo desarrollador -->
        <section class="card-box">
            <h2>Autores</h2>
            <ul class="lista-autores">
                <li>David Lorenzo Vásquez</li>
                <li>Ailin Alejandra Hernández Pacheco</li>
                <li>Ozem Ezbai Juárez Pérez</li>
                <li>Alexander Pablo Sánchez</li>
            </ul>
        </section>

        <!-- Formulario voluntario de registro para el estudio -->
        <section class="card-box registro-box" id="registro">
            <span class="etiqueta-destacada">Participación Opcional</span>
            <h2>Registro para el Estudio de la Aplicación</h2>
            <p class="texto-base">
                Si gustas apoyar el desarrollo y estudio de esta aplicación, puedes dejar tus datos de forma voluntaria. Esta información nos ayuda a conocer mejor a quienes prueban la plataforma.
            </p>

            <?php if ($mensajeRegistro !== ""): ?>
                <div class="alerta-registro <?php echo $tipoMensaje === 'exito' ? 'alerta-exito' : 'alerta-error'; ?>" role="alert">
                    <?php echo htmlspecialchars($mensajeRegistro, ENT_QUOTES, "UTF-8"); ?>
                </div>
            <?php endif; ?>

            <form action="acerca.php#registro" method="POST" class="form-registro">
                <div class="form-grid">
                    <div class="campo-form">
                        <label for="nombre">Nombre completo</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value="<?php echo htmlspecialchars($nombre, ENT_QUOTES, "UTF-8"); ?>"
                            placeholder="Ej. Ana López"
                            required
                        >
                    </div>

                    <div class="campo-form">
                        <label for="gmail">Correo Gmail</label>
                        <input
                            type="email"
                            id="gmail"
                            name="gmail"
                            value="<?php echo htmlspecialchars($gmail, ENT_QUOTES, "UTF-8"); ?>"
                            placeholder="ejemplo@gmail.com"
                            required
                        >
                    </div>

                    <div class="campo-form">
                        <label for="sexo">Sexo</label>
                        <select id="sexo" name="sexo" required>
                            <option value="" <?php echo $sexo === "" ? "selected" : ""; ?>>Selecciona una opción</option>
                            <option value="Masculino" <?php echo $sexo === "Masculino" ? "selected" : ""; ?>>Masculino</option>
                            <option value="Femenino" <?php echo $sexo === "Femenino" ? "selected" : ""; ?>>Femenino</option>
                            <option value="Prefiero no decir" <?php echo $sexo === "Prefiero no decir" ? "selected" : ""; ?>>Prefiero no decir</option>
                        </select>
                    </div>

                    <div class="campo-form">
                        <label for="edad">Edad</label>
                        <input
                            type="number"
                            id="edad"
                            name="edad"
                            min="10"
                            max="99"
                            value="<?php echo htmlspecialchars($edad, ENT_QUOTES, "UTF-8"); ?>"
                            placeholder="Ej. 17"
                            required
                        >
                    </div>

                    <div class="campo-form">
                        <label for="grupo">Grupo</label>
                        <input
                            type="text"
                            id="grupo"
                            name="grupo"
                            value="<?php echo htmlspecialchars($grupo, ENT_QUOTES, "UTF-8"); ?>"
                            placeholder="Ej. 502"
                            required
                        >
                    </div>

                    <div class="campo-form">
                        <label for="especialidad">Especialidad</label>
                        <input
                            type="text"
                            id="especialidad"
                            name="especialidad"
                            value="<?php echo htmlspecialchars($especialidad, ENT_QUOTES, "UTF-8"); ?>"
                            placeholder="Ej. Programación"
                            required
                        >
                    </div>
                </div>

                <div class="acerca-acciones">
                    <button type="submit" name="enviar_registro" class="btn-principal">Registrarme para el estudio</button>
                </div>
            </form>
        </section>

    </main>

    <!-- Pie de página con líneas de ayuda y orientación estudiantil -->
    <footer class="footer-ayuda">
        <div class="footer-contenido">
            <div class="footer-col">
                <h3>Líneas de Ayuda y Emergencia Psicológica</h3>
                <ul>
                    <li><strong>Línea de la Vida (México):</strong> 800 911 2000 — Atención gratuita y confidencial las 24 horas.</li>
                    <li><strong>SAPTEL:</strong> 55 5259 8121 — Apoyo psicológico a distancia todo el año.</li>
                    <li><strong>Emergencias:</strong> 911 — Atención inmediata ante situaciones de riesgo.</li>
                    <li><strong>Línea UNAM de Ayuda Psicológica:</strong> 55 5025 0855 — Orientación psicológica.</li>
                </ul>
            </div>
            <div class="footer-col">
                <h3>Acompañamiento Estudiantil</h3>
                <p>Cuidar tu salud mental es parte fundamental de tu formación. Si necesitas orientación, acércate a un profesional o a estas líneas de apoyo.</p>
            </div>
        </div>
    </footer>

</body>
</html>