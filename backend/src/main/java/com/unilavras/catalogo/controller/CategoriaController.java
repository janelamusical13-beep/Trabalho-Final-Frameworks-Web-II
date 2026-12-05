package com.unilavras.catalogo.controller;

import com.unilavras.catalogo.model.Categoria;
import com.unilavras.catalogo.service.CategoriaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categorias")
@CrossOrigin(origins = "*")
@Tag(name = "Categorias", description = "Gerenciamento de categorias de livros (Protegido por JWT)")
public class CategoriaController {
    private final CategoriaService service;
    public CategoriaController(CategoriaService service) { this.service = service; }

    @GetMapping
    @Operation(summary = "Listar todas as categorias")
    public List<Categoria> listar() { return service.listarTodas(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar nova categoria")
    public Categoria criar(@Valid @RequestBody Categoria categoria) { return service.salvar(categoria); }
}
