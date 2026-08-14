# Sistema de Matrícula Académica (React)

## Resumen
Aplicación web desarrollada en React que permite a un estudiante iniciar sesión con su ID, seleccionar cursos del semestre actual, validar cupos y créditos, y confirmar la matrícula.  
La matrícula confirmada se guarda en **localStorage** y los cursos quedan bloqueados.

## Tecnologías
- React 18
- Node.js 16+
- CSS (App.css, index.css)
- localStorage para persistencia
- Jest + React Testing Library para pruebas

## Instalación
Clona el repositorio y ejecuta:

-pm install
npm start


## Uso

- Ingresa el ID de estudiante en el formulario de inicio de sesión.
- Selecciona cursos disponibles del semestre actual.
- Verifica que no excedas el límite de créditos permitidos.
- Haz clic en Confirmar matrícula.
- Se mostrará un resumen con los cursos seleccionados y el total de créditos.

## Estudiantes de prueba

Puedes iniciar sesión con los siguientes IDs:

- 101  Juan Pérez 
- 202  María Gómez 
- 303  Carlos Ruiz 
- 404  Ana Torres 

## Validaciones implementadas

- Solo cursos del semestre del estudiante.
- No se permiten cursos sin cupos.
- No exceder créditos permitidos.
- Bloqueo si el estudiante no está matriculado.
- Una vez confirmada la matrícula, los cursos quedan deshabilitados.

## Pruebas

Ejecuta los tests con:

- npm test
Se valida el flujo de login, selección de cursos, confirmación y guardado en localStorage.

## Estructura del proyecto

- src/App.jsx  lógica principal de login, selección y confirmación.

- src/App.css  estilos de la aplicación.

- src/index.js  punto de entrada.

- src/App.test.js  pruebas automatizadas.

## Limitaciones

Los datos de estudiantes y cursos están definidos en arrays dentro del código (no hay backend real).
Persistencia solo en localStorage.
No incluye autenticación avanzada.

## Enlaces

- Repositorio en GitHub: https://github.com/erickpertuz0422-dev/PruebaTecnica_React.git

- Demo en Vercel: https://prueba-tecnica-react-khaki.vercel.app/

## Autor
- Erick Pertuz