import { useState } from 'react';
import {
  Container, Paper, Typography, TextField, Button, Box, Alert, Stack, Tabs, Tab
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [aba, setAba] = useState(0); // 0 = Login, 1 = Registro
  const [email, setEmail] = useState('admin@unilavras.edu.br');
  const [senha, setSenha] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErro(null);
      const res = aba === 0
        ? await AuthService.login({ email, senha })
        : await AuthService.register({ email, senha });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userEmail', res.data.email);
      navigate('/');
    } catch (err) {
      setErro(err.response?.data?.message || 'Falha na autenticação. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={600} align="center" mb={2}>
          Biblioteca Unilavras
        </Typography>

        <Tabs value={aba} onChange={(_, v) => setAba(v)} centered sx={{ mb: 3 }}>
          <Tab label="Entrar" />
          <Tab label="Criar Conta" />
        </Tabs>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              fullWidth
            />
            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {loading ? 'Aguarde...' : aba === 0 ? 'Entrar com JWT' : 'Registrar e Entrar'}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
