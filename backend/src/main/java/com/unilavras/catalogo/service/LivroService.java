package com.unilavras.catalogo.service;

import com.unilavras.catalogo.model.Categoria;
import com.unilavras.catalogo.model.Livro;
import com.unilavras.catalogo.repository.CategoriaRepository;
import com.unilavras.catalogo.repository.LivroRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class LivroService {
    private final LivroRepository livroRepository;
    private final CategoriaRepository categoriaRepository;

    public LivroService(LivroRepository livroRepository, CategoriaRepository categoriaRepository) {
        this.livroRepository = livroRepository;
        this.categoriaRepository = categoriaRepository;
    }

    public List<Livro> listarTodos() { return livroRepository.findAll(); }

    public Livro buscarPorId(Long id) {
        return livroRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Livro não encontrado"));
    }

    public Livro criar(Livro livro) {
        livro.setCategoria(validarCategoria(livro));
        return livroRepository.save(livro);
    }

    public Livro atualizar(Long id, Livro dadosAtualizados) {
        Livro existente = buscarPorId(id);
        Categoria categoria = validarCategoria(dadosAtualizados);
        existente.setTitulo(dadosAtualizados.getTitulo());
        existente.setAutor(dadosAtualizados.getAutor());
        existente.setAnoPublicacao(dadosAtualizados.getAnoPublicacao());
        existente.setCategoria(categoria);
        return livroRepository.save(existente);
    }

    public void deletar(Long id) {
        livroRepository.delete(buscarPorId(id));
    }

    private Categoria validarCategoria(Livro livro) {
        if (livro.getCategoria() == null || livro.getCategoria().getId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "ID da categoria é obrigatório");
        }
        return categoriaRepository.findById(livro.getCategoria().getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Categoria não encontrada"));
    }
}
