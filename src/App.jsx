import { useMemo, useState } from 'react';
import './App.css';

const estudiantesDemo = [
  {
    id: 101,
    nombre: 'Juan Pérez',
    carrera: 'Ingeniería de Sistemas',
    semestre: 2,
    matriculado: true,
    creditosPermitidos: 20,
  },
  {
    id: 202,
    nombre: 'María Gómez',
    carrera: 'Ingeniería de Sistemas',
    semestre: 1,
    matriculado: true,
    creditosPermitidos: 12,
  },
  {
    id: 303,
    nombre: 'Carlos Ruiz',
    carrera: 'Ingeniería de Sistemas',
    semestre: 2,
    matriculado: true,
    creditosPermitidos: 12,
  },
  {
    id: 404,
    nombre: 'Ana Torres',
    carrera: 'Ingeniería de Sistemas',
    semestre: 1,
    matriculado: false,
    creditosPermitidos: 18,
  },
];

const cursosDisponibles = [
  { id: 1, nombre: 'Matemáticas Aplicadas', codigo: 'MAT101', creditos: 3, semestre: 1, limiteCupos: 30, matriculados: 25 },
  { id: 2, nombre: 'Programación en React', codigo: 'PRG201', creditos: 4, semestre: 2, limiteCupos: 20, matriculados: 18 },
  { id: 3, nombre: 'Física Básica', codigo: 'FIS102', creditos: 4, semestre: 2, limiteCupos: 40, matriculados: 30 },
  { id: 4, nombre: 'Bases de Datos', codigo: 'BD202', creditos: 3, semestre: 2, limiteCupos: 25, matriculados: 17 },
  { id: 5, nombre: 'Álgebra Lineal', codigo: 'ALG103', creditos: 4, semestre: 1, limiteCupos: 50, matriculados: 35 },
  { id: 6, nombre: 'Diseño de Interfaces', codigo: 'UX203', creditos: 3, semestre: 2, limiteCupos: 15, matriculados: 10 },
];

function App() {
  const [student, setStudent] = useState(null);
  const [studentId, setStudentId] = useState('');
  const [seleccionados, setSeleccionados] = useState([]);
  const [confirmado, setConfirmado] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const cursosValidos = useMemo(
    () =>
      student
        ? cursosDisponibles.filter(
            (curso) =>
              curso.semestre === student.semestre &&
              curso.matriculados < curso.limiteCupos
          )
        : [],
    [student]
  );

  const creditosTotales = seleccionados.reduce((total, cursoId) => {
    const curso = cursosDisponibles.find((item) => item.id === cursoId);
    return total + (curso ? curso.creditos : 0);
  }, 0);

  const handleLogin = (event) => {
    event.preventDefault();
    const idBuscado = Number(studentId);
    const estudiante = estudiantesDemo.find((item) => item.id === idBuscado);

    if (!estudiante) {
      setMensaje('No se encontró un estudiante con ese ID.');
      return;
    }

    setStudent(estudiante);
    setSeleccionados([]);
    setConfirmado(false);
    setMensaje(
      estudiante.matriculado
        ? ''
        : 'Tu estado de matrícula está inactivo. No puedes inscribir cursos en este periodo.'
    );
  };

  const handleToggleCurso = (cursoId) => {
    if (!student) return;

    if (confirmado) {
      setMensaje('La matrícula ya fue confirmada. No puedes realizar más cambios.');
      return;
    }

    const curso = cursosDisponibles.find((item) => item.id === cursoId);
    if (!curso) return;

    if (curso.semestre !== student.semestre) {
      setMensaje('Solo puedes seleccionar cursos del semestre actual.');
      return;
    }

    if (curso.matriculados >= curso.limiteCupos) {
      setMensaje('No hay cupos disponibles para este curso.');
      return;
    }

    if (!student.matriculado) {
      setMensaje('Debes estar matriculado en el periodo académico para asignar cursos.');
      return;
    }

    const yaSeleccionado = seleccionados.includes(cursoId);

    if (yaSeleccionado) {
      setSeleccionados((actual) => actual.filter((id) => id !== cursoId));
      setMensaje('');
      return;
    }

    const nuevoTotal = creditosTotales + curso.creditos;
    if (nuevoTotal > student.creditosPermitidos) {
      setMensaje('Has excedido el límite de créditos permitidos para este semestre.');
      return;
    }

    setSeleccionados((actual) => [...actual, cursoId]);
    setMensaje('');
  };

  const handleConfirmar = () => {
    if (!student) return;

    if (!student.matriculado) {
      setMensaje('Tu estado de matrícula está inactivo. No puedes confirmar la inscripción.');
      return;
    }

    if (seleccionados.length === 0) {
      setMensaje('Debes elegir al menos un curso antes de confirmar.');
      return;
    }

    if (creditosTotales > student.creditosPermitidos) {
      setMensaje('La matrícula supera el límite de créditos permitidos.');
      return;
    }

    const resumen = {
      estudiante: student.nombre,
      carrera: student.carrera,
      cursos: seleccionados.map((cursoId) =>
        cursosDisponibles.find((curso) => curso.id === cursoId)
      ),
      creditos: creditosTotales,
      fecha: new Date().toISOString(),
    };

    localStorage.setItem('matriculaConfirmada', JSON.stringify(resumen));
    setConfirmado(true);
    setMensaje('Matrícula confirmada correctamente. Tus cursos quedaron bloqueados.');
  };

  const handleLogout = () => {
    setStudent(null);
    setStudentId('');
    setSeleccionados([]);
    setConfirmado(false);
    setMensaje('');
  };

  const cursosSeleccionados = seleccionados
    .map((id) => cursosDisponibles.find((curso) => curso.id === id))
    .filter(Boolean);

  if (!student) {
    return (
      <div className="app-shell login-shell">
        <div className="login-card">
          <header className="login-header">
            <div className="brand-block">
              <img
                src={`${process.env.PUBLIC_URL}/logoU.png`}
                alt="Universidad Autónoma del Caribe"
                className="brand-logo"
              />
              <div className="brand-copy">
                <p className="eyebrow">SISTEMA DE MATRÍCULA ACADÉMICA</p>
                <h1>Inicio de sesión</h1>
              </div>
            </div>
          </header>

          <form className="login-form" onSubmit={handleLogin}>
            <label htmlFor="studentId">ID de estudiante</label>
            <input
              id="studentId"
              type="number"
              min="1"
              value={studentId}
              onChange={(event) => setStudentId(event.target.value)}
              placeholder="Ingresa tu ID institucional"
            />
            <button type="submit" className="primary-button">Iniciar sesión</button>
          </form>

          {mensaje && <p className="alert">{mensaje}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="card">
        <header className="header">
          <div className="brand-block">
            <img
              src={`${process.env.PUBLIC_URL}/logoU.png`}
              alt="Universidad Autónoma del Caribe"
              className="brand-logo"
            />
            <div className="brand-copy">
              <p className="eyebrow">SISTEMA DE MATRÍCULA ACADÉMICA</p>
              <h1>Panel de matrícula</h1>
            </div>
          </div>
        </header>

        <div className="toolbar">
          <div className="student-box">
            <strong>{student.nombre}</strong>
            <span>{student.carrera}</span>
            <span>Semestre: {student.semestre}</span>
            <span>Estado: {student.matriculado ? 'Matriculado' : 'No matriculado'}</span>
          </div>

          <button type="button" className="secondary-button" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>

        <div className="stats">
          <span>Créditos permitidos: {student.creditosPermitidos}</span>
          <span>Créditos totales: {creditosTotales}</span>
        </div>

        <section className="course-list">
          {cursosValidos.map((curso) => {
            const checked = seleccionados.includes(curso.id);
            const sinCupo = curso.matriculados >= curso.limiteCupos;
            const bloqueado = sinCupo || confirmado;

            return (
              <label
                key={curso.id}
                className={`course-card ${checked ? 'selected' : ''} ${bloqueado ? 'disabled' : ''}`}
                aria-label={curso.nombre}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={bloqueado}
                  onChange={() => handleToggleCurso(curso.id)}
                />
                <div>
                  <h3>{curso.nombre}</h3>
                  <p>
                    {curso.codigo} · {curso.creditos} créditos · Cupos: {curso.matriculados}/{curso.limiteCupos}
                  </p>
                </div>
              </label>
            );
          })}
        </section>

        {mensaje && <p className="alert">{mensaje}</p>}

        <button type="button" className="confirm-button" onClick={handleConfirmar} disabled={confirmado}>
          Confirmar matrícula
        </button>

        {confirmado && (
          <section className="summary">
            <h2>Resumen de matrícula</h2>
            <ul>
              {cursosSeleccionados.map((curso) => (
                <li key={curso.id}>
                  {curso.nombre} ({curso.codigo}) - {curso.creditos} créditos
                </li>
              ))}
            </ul>
            <p>
              <strong>Total:</strong> {creditosTotales} créditos
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
