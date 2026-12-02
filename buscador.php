<!DOCTYPE html>
<html lang="es">
<!--
  Vista principal del buscador interactivo de emociones.
  Permite al usuario seleccionar su estado de ánimo actual para visualizar
  recomendaciones prácticas y enlaces de apoyo psicológico.
-->
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buscador - Salud Mental en Adolescentes</title>
    <link rel="stylesheet" href="styles.css?v=8">
</head>
<body>

    <!-- Barra de navegación principal compartida entre vistas -->
    <header class="navbar">
        <div class="logo-container">
            <img src="logo.png" alt="Logo del programa Salud Mental en Adolescentes" class="logo">
        </div>
        <h1 class="site-title">Salud Mental en Adolescentes</h1>
        <nav class="nav-links" aria-label="Navegación principal">
            <a href="index.php">Inicio</a>
            <a href="buscador.php" class="active" aria-current="page">Buscador</a>
            <a href="acerca.php">Acerca de</a>
        </nav>
    </header>

    <main class="buscador-layout">
        <div class="columna-principal">

            <!-- Selector interactivo de estados de ánimo -->
            <section class="card-box" aria-labelledby="titulo-selector-emociones">
                <h2 id="titulo-selector-emociones">¿Cómo te sientes hoy?</h2>
                <div class="tabla-wrapper">
                    <table class="tabla-emociones">
                        <tbody>
                            <tr>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="bien" aria-label="Sentirse bien">
                                        <span class="emoji" aria-hidden="true">👍</span>
                                        <span>Bien</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="genial" aria-label="Sentirse genial">
                                        <span class="emoji" aria-hidden="true">🤩</span>
                                        <span>Genial</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="enojado" aria-label="Sentirse enojado">
                                        <span class="emoji" aria-hidden="true">😡</span>
                                        <span>Enojado</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="al100" aria-label="Sentirse al 100">
                                        <span class="emoji" aria-hidden="true">💯</span>
                                        <span>Al 100</span>
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="ansioso" aria-label="Sentirse ansioso">
                                        <span class="emoji" aria-hidden="true">😰</span>
                                        <span>Ansioso</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="triste" aria-label="Sentirse triste">
                                        <span class="emoji" aria-hidden="true">😭</span>
                                        <span>Triste</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="apoyo" aria-label="Indicar que necesita apoyo">
                                        <span class="emoji" aria-hidden="true">🙌</span>
                                        <span>Necesito Apoyo</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="decaido" aria-label="Sentirse decaído">
                                        <span class="emoji" aria-hidden="true">😟</span>
                                        <span>Decaído</span>
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="estresado" aria-label="Sentirse estresado">
                                        <span class="emoji" aria-hidden="true">🤯</span>
                                        <span>Estresado</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="agradecido" aria-label="Sentirse agradecido">
                                        <span class="emoji" aria-hidden="true">🙏</span>
                                        <span>Agradecido</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="confundido" aria-label="Sentirse confundido">
                                        <span class="emoji" aria-hidden="true">🤔</span>
                                        <span>Confundido</span>
                                    </button>
                                </td>
                                <td>
                                    <button type="button" class="btn-emocion" data-emocion="cansado" aria-label="Sentirse cansado">
                                        <span class="emoji" aria-hidden="true">🥱</span>
                                        <span>Cansado</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Contenedor dinámico: muestra información general o tarjetas según la emoción elegida -->
            <section class="card-box" id="contenedor-dinamico" aria-live="polite">
                <div id="info-inicial">
                    <h2>¿Qué es la Salud Mental y por qué es importante?</h2>
                    <p class="texto-base">
                        La salud mental abarca nuestro bienestar emocional, psicológico y social. Influye en cómo pensamos, sentimos y actuamos ante los retos cotidianos, además de ayudar a regular el estrés, relacionarnos sanamente con los demás y tomar decisiones en la adolescencia.
                    </p>
                    <div class="pilares-grid">
                        <div class="pilar-item">
                            <strong>Equilibrio Emocional</strong>
                            <p>Reconocer tus emociones a tiempo te permite responder con calma en lugar de actuar por impulso.</p>
                        </div>
                        <div class="pilar-item">
                            <strong>Crecimiento Personal</strong>
                            <p>Cuidar tu mente fortalece tu concentración, tu motivación y tu capacidad para superar obstáculos.</p>
                        </div>
                    </div>
                    <p class="indicacion-click">👆 Haz clic en cualquier emoción de la tabla para ver rectángulos con consejos prácticos.</p>
                </div>

                <!-- Vista de resultados poblada por script.js al seleccionar una emoción -->
                <div id="resultados-emocion" style="display: none;">
                    <div class="cabecera-resultados">
                        <h2 id="titulo-emocion">Consejos para tu emoción</h2>
                        <button type="button" id="btn-reset" class="btn-secundario">Ver info general</button>
                    </div>
                    <div id="lista-rectangulos" class="rectangulos-container"></div>
                </div>
            </section>

        </div>
    </main>

    <!-- Pie de página con líneas de atención psicológica y emergencia -->
    <footer class="footer-ayuda">
        <div class="footer-contenido">
            <div class="footer-col">
                <h3>Líneas de Ayuda y Emergencia Psicológica</h3>
                <ul>
                    <li><strong>Línea de la Vida (México):</strong> 800 911 2000 (Atención 24/7, gratuita)</li>
                    <li><strong>SAPTEL:</strong> 55 5259 8121 (Apoyo psicológico y orientación)</li>
                    <li><strong>Emergencias:</strong> 911 (Atención inmediata nacional)</li>
                    <li><strong>Línea UNAM de Ayuda Psicológica:</strong> 55 5025 0855</li>
                </ul>
            </div>
            <div class="footer-col">
                <h3>Acompañamiento Juvenil</h3>
                <p>Hablar con un profesional, orientador escolar o persona de confianza es una forma valiente de cuidar tu bienestar.</p>
            </div>
        </div>
    </footer>

    <script src="script.js?v=8"></script>
</body>
</html>