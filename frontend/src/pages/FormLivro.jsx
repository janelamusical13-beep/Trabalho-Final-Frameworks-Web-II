import { useEffect, useState } from 'react';
import {
  Container, Typography, TextField, Button, MenuItem, Paper,
  Box, CircularProgress, Alert, Stack
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { CategoriaService, LivroService } from '../services/api';

export default function FormLivro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdicao = Boolean(id);

  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [anoPublicacao, setAnoPublicacao] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categorias, setCategorias] = useState([]);

  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const inicializar = async () => {
      try {
        setLoading(true);
        const catRes = await CategoriaService.listar();
        setCategorias(catRes.data);

        if (isEdicao) {
          const livroRes = await LivroService.buscarPorId(id);
          const l = livroRes.data;
          setTitulo(l.titulo);
          setAutor(l.autor);
          setAnoPublicacao(l.anoPublicacao);
          setCategoriaId(l.categoria?.id || '');
        }
      } catch (err) {
        setErro('Erro ao carregar dados do formulário.');
      } finally {
        setLoading(false);
      }
    };
    inicializar();
  }, [id, isEdicao]);

  const handleNovaCategoria = async () => {
    const nome = window.prompt('Nome da nova categoria:');
    if (!nome || !nome.trim()) return;
    try {
      const res = await CategoriaService.criar({ nome: nome.trim() });
      setCategorias((prev) => [...prev, res.data]);
      setCategoriaId(res.data.id);
    } catch (err) {
      setErro('Erro ao criar categoria (verifique se já não existe).');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSalvando(true);
      setErro(null);

      const payload = {
        titulo,
        autor,
        anoPublicacao: Number(anoPublicacao),
        categoria: { id: Number(categoriaId) },
      };

      if (isEdicao) {
        await LivroService.atualizar(id, payload);
      } else {
        await LivroService.criar(payload);
      }

      navigate('/');
    } catch (err) {
      setErro(err.response?.data?.message || 'Erro ao salvar livro. Verifique os campos.');
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" my={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={600} mb={3}>
          {isEdicao ? 'Editar Livro' : 'Novo Livro'}
        </Typography>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField label="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} required fullWidth />
            <TextField label="Autor" value={autor} onChange={(e) => setAutor(e.target.value)} required fullWidth />
            <TextField label="Ano de Publicação" type="number" value={anoPublicacao} onChange={(e) => setAnoPublicacao(e.target.value)} required fullWidth />
            <Box display="flex" gap={1}>
              <TextField select label="Categoria" value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)} required fullWidth>
                {categorias.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>{cat.nome}</MenuItem>
                ))}
              </TextField>
              <Button variant="outlined" onClick={handleNovaCategoria} sx={{ whiteSpace: 'nowrap' }}>
                + Categoria
              </Button>
            </Box>

            <Box display="flex" gap={2} justifyContent="flex-end" pt={1}>
              <Button variant="text" onClick={() => navigate('/')} disabled={salvando}>Cancelar</Button>
              <Button type="submit" variant="contained" disabled={salvando}>
                {salvando ? 'Salvando...' : 'Salvar'}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
