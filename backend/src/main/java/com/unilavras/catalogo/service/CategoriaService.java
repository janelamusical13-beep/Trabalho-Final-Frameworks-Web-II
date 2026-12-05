package com.unilavras.catalogo.service;

import com.unilavras.catalogo.model.Categoria;
import com.unilavras.catalogo.repository.CategoriaRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoriaService {
    private final CategoriaRepository repository;
    public CategoriaService(CategoriaRepository repository) { this.repository = repository; }
    public List<Categoria> listarTodas() { return repository.findAll(); }
    public Categoria salvar(Categoria categoria) { return repository.save(categoria); }
}
