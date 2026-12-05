package com.unilavras.catalogo.repository;

import com.unilavras.catalogo.model.Livro;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LivroRepository extends JpaRepository<Livro, Long> {}
