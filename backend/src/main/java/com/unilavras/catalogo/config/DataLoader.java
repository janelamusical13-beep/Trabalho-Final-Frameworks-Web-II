package com.unilavras.catalogo.config;

import com.unilavras.catalogo.model.Categoria;
import com.unilavras.catalogo.model.Livro;
import com.unilavras.catalogo.model.Usuario;
import com.unilavras.catalogo.repository.CategoriaRepository;
import com.unilavras.catalogo.repository.LivroRepository;
import com.unilavras.catalogo.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataLoader {
    @Bean
    CommandLineRunner carregarDadosIniciais(
            CategoriaRepository catRepo,
            LivroRepository livroRepo,
            UsuarioRepository userRepo,
            PasswordEncoder encoder
    ) {
        return args -> {
            if (userRepo.count() == 0) {
                userRepo.save(new Usuario("admin@unilavras.edu.br", encoder.encode("123456")));
            }
            if (catRepo.count() == 0) {
                Categoria eng = catRepo.save(new Categoria("Engenharia de Software"));
                Categoria ficcao = catRepo.save(new Categoria("Ficção Científica"));
                Categoria arq = catRepo.save(new Categoria("Arquitetura de Sistemas"));

                livroRepo.save(new Livro("Clean Code", "Robert C. Martin", 2008, eng));
                livroRepo.save(new Livro("Designing Data-Intensive Applications", "Martin Kleppmann", 2017, arq));
                livroRepo.save(new Livro("Duna", "Frank Herbert", 1965, ficcao));
            }
        };
    }
}
