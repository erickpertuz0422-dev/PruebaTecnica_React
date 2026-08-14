import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('allows logging in with a demo student and confirms enrollment summary', async () => {
  render(<App />);

  expect(screen.getByText(/inicio de sesión/i)).toBeInTheDocument();
  expect(screen.queryByText(/acceso rápido/i)).not.toBeInTheDocument();

  await userEvent.clear(screen.getByLabelText(/id de estudiante/i));
  await userEvent.type(screen.getByLabelText(/id de estudiante/i), '101');
  await userEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }));

  expect(screen.getByText(/Juan Pérez/i)).toBeInTheDocument();

  const reactCourse = screen.getByRole('checkbox', { name: /programación en react/i });
  const physicsCourse = screen.getByRole('checkbox', { name: /física básica/i });
  const databaseCourse = screen.getByRole('checkbox', { name: /bases de datos/i });

  await userEvent.click(reactCourse);
  await userEvent.click(physicsCourse);
  await userEvent.click(databaseCourse);

  expect(screen.getByText(/Créditos totales: 11/i)).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: /confirmar matrícula/i }));

  expect(screen.getByText(/Resumen de matrícula/i)).toBeInTheDocument();
  expect(screen.getByText(/Matrícula confirmada correctamente/i)).toBeInTheDocument();
  expect(screen.getByRole('list')).toHaveTextContent(/Programación en React/i);
  expect(screen.getByRole('list')).toHaveTextContent(/Bases de Datos/i);
  expect(localStorage.getItem('matriculaConfirmada')).toContain('Juan Pérez');

  expect(reactCourse).toBeDisabled();
  expect(physicsCourse).toBeDisabled();
  expect(databaseCourse).toBeDisabled();
  expect(screen.getByRole('button', { name: /confirmar matrícula/i })).toBeDisabled();
});
