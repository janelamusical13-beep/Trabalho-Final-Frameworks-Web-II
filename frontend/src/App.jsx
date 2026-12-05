import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import Navbar from './components/Navbar';
import ListaLivros from './pages/ListaLivros';
import FormLivro from './pages/FormLivro';
import Login from './pages/Login';

function RotaProtegida({ children }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RotaProtegida><ListaLivros /></RotaProtegida>} />
        <Route path="/novo" element={<RotaProtegida><FormLivro /></RotaProtegida>} />
        <Route path="/editar/:id" element={<RotaProtegida><FormLivro /></RotaProtegida>} />
      </Routes>
    </BrowserRouter>
  );
}
