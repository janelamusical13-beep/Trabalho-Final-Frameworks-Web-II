package com.unilavras.catalogo.controller;

import com.unilavras.catalogo.model.Livro;
import com.unilavras.catalogo.service.LivroService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/livros")
@CrossOrigin(origins = "*")
@Tag(name = "Livros", description = "Operações CRUD de livros (Protegido por JWT)")
public class LivroController {
    private final LivroService service;
    public LivroController(LivroService service) { this.service = service; }

    @GetMapping
    @Operation(summary = "Listar todos os livros")
    public List<Livro> listar() { return service.listarTodos(); }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar livro por ID")
    public Livro buscarPorId(@PathVariable Long id) { return service.buscarPorId(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar um novo livro")
    public Livro criar(@Valid @RequestBody Livro livro) { return service.criar(livro); }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar dados de um livro existente")
    public Livro atualizar(@PathVariable Long id, @Valid @RequestBody Livro livro) { return service.atualizar(id, livro); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Remover um livro pelo ID")
    public void deletar(@PathVariable Long id) { service.deletar(id); }
}
