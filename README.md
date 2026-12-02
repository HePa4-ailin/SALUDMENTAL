# Salud Mental en Adolescentes

Plataforma web orientada a la concientización,la practica y el apoyo emocional para estudiantes adolescentes principalmente del CECYTE Plantel 01, con consejos según el estado de ánimo, líneas de atención y un formulario de registro voluntario para el estudio del proyecto.

![salud mental](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMUKpg5ucIAkpcmpSJrdiLJCXk-SrobZUfQ_ssMvitXA&s=10) 

---

## Autores

* David Lorenzo Vazquez
* Ozem Ezbai Juarez Perez
* Ailin Alejandra Hernandez Pacheco
* Alexander Pablo Sanchez

---

## Estructura del proyecto

| Archivo | Descripción |
| :--- | :--- |
| `index.php` | Página principal con introducción al bienestar emocional, video orientativo, hábitos, señales cotidianas y líneas de ayuda. |
| `conexion.php` | Conexión a la base de datos MySQL (`bdsaludmental`) mediante `mysql` con codificación `utf8mb4`. |
| `script.js` | Catálogo `datosEmociones` y funciones en JavaScript para renderizar dinámicamente las tarjetas de consejos. |
| `styles.css` | Estilos visuales, diseño en cuadrícula y reglas responsivas para pantallas pequeñas. |

---

## Base de datos y requisitos locales
~~Para crear tu base de datos~~
1. Tener instalado un servidor local con **PHP** y **MySQL** (por ejemplo, XAMPP).
2. Crear la base de datos llamada bdsaludmenta y la tabla registros_estudio con los campos nombre, gmail, sexo, edad, grupo y especialidad.
3. Colocar los archivos del proyecto dentro de la carpeta del servidor web y abrir `index.php` en el navegador.

---

##Creacion de la tabla registro de estudiantes

 ```sql
CREATE TABLE IF NOT EXISTS registros_estudio (
    id_registro INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    gmail VARCHAR(150) NOT NULL,
    sexo VARCHAR(30) NOT NULL,
    edad TINYINT UNSIGNED NOT NULL,
    grupo VARCHAR(30) NOT NULL,
    especialidad VARCHAR(100) NOT NULL,
    fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## Convenciones de estilo y documentación

* **DocBlocks (`/** ... */`):** Incluyen `@author`, `@param` y `@return` (con su breve descripción) en funciones y archivos clave.
* **Nombres significativos y casings:** Se usa `camelCase` en variables y funciones descriptivas, sangría uniforme y saltos de línea para mantener el código legible.

---

## Comandos básicos de Git
**Anotar estos comandos en la terminal CMD de la carpeta**
~~commits de github~~

`git init`

`git status`

`git add .`

`git commit -m` "Documentación y README del proyecto"

`git push`
