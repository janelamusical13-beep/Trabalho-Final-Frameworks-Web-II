import { useEffect, useState } from 'react';
import {
  Container, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, IconButton, CircularProgress, Alert, Chip, Box, Button
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';
import { LivroService } from '../services/api';

export default function ListaLivros() {
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarLivros = async () => {
    try {
      setLoading(true);
      setErro(null);
      const response = await LivroService.listar();
      setLivros(response.data);
    } catch (err) {
      setErro('Erro ao carregar livros. Verifique se o backend Spring Boot está rodando.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarLivros();
  }, []);

  const handleExcluir = async (id, titulo) => {
    if (!window.confirm(`Deseja realmente excluir "${titulo}"?`)) return;
    try {
      await LivroService.deletar(id);
      setLivros((prev) => prev.filter((livro) => livro.id !== id));
    } catch (err) {
      setErro('Não foi possível excluir o livro.');
    }
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={600}>
          Catálogo de Livros
        </Typography>
        <Button variant="contained" component={RouterLink} to="/novo">
          Cadastrar Livro
        </Button>
      </Box>

      {erro && <Alert severity="error" sx={{ mb: 3 }}>{erro}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" my={6}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Título</strong></TableCell>
                <TableCell><strong>Autor</strong></TableCell>
                <TableCell><strong>Ano</strong></TableCell>
                <TableCell><strong>Categoria</strong></TableCell>
                <TableCell align="right"><strong>Ações</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {livros.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Nenhum livro cadastrado.
                  </TableCell>
                </TableRow>
              ) : (
                livros.map((livro) => (
                  <TableRow key={livro.id} hover>
                    <TableCell>{livro.titulo}</TableCell>
                    <TableCell>{livro.autor}</TableCell>
                    <TableCell>{livro.anoPublicacao}</TableCell>
                    <TableCell>
                      <Chip label={livro.categoria?.nome} size="small" color="primary" variant="outlined" />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" component={RouterLink} to={`/editar/${livro.id}`} title="Editar">
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleExcluir(livro.id, livro.titulo)} title="Excluir">
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}
