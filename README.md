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

## Decisiones Técnicas

- Migración a App.jsx
  Se reemplazó `App.js` por `App.jsx` para mantener consistencia con la sintaxis moderna de React y facilitar la organización de componentes.

- Persistencia en LocalStorage  
  Se eligió `localStorage` como mecanismo de persistencia para simular la matrícula académica sin necesidad de un backend real. Esto permite que los datos del estudiante se mantengan entre sesiones en el navegador.

- Validaciones de matrícula en frontend  
  Se implementaron reglas de negocio directamente en la interfaz:  
  - Solo se permiten cursos del semestre actual.  
  - No se pueden seleccionar cursos sin cupos disponibles.  
  - Se controla que no se exceda el máximo de créditos permitidos.

- Separación de estilos  
  Se organizaron estilos globales en `index.css` y específicos de la aplicación en `App.css`, garantizando modularidad y mantenibilidad.

- Pruebas unitarias  
  Se añadieron pruebas en `App.test.js` para validar el flujo principal: login de estudiante, selección de cursos y confirmación de matrícula.

- Recursos gráficos institucionales  
  Se incluyó el logo de la universidad y otros assets en la carpeta `public/` y `src/assets/` para reforzar la identidad visual de la aplicación.

- Documentación en README
  Se adaptó el README para describir el proyecto real, incluyendo instrucciones de instalación, IDs de prueba y limitaciones del sistema.


## Enlaces

- Repositorio en GitHub: https://github.com/Epertuz04/PruebaTecnica_React.git

- Demo en Vercel: https://vercel.com/personales4/prueba-tecnica-react/4UuK2mjkMuN18E8fEbpnnEgGGdeJ

## Autor
- Erick Pertuz