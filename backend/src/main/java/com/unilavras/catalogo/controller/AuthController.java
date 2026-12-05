package com.unilavras.catalogo.controller;

import com.unilavras.catalogo.dto.AuthRequest;
import com.unilavras.catalogo.dto.AuthResponse;
import com.unilavras.catalogo.model.Usuario;
import com.unilavras.catalogo.repository.UsuarioRepository;
import com.unilavras.catalogo.security.JwtService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
@Tag(name = "Autenticação", description = "Endpoints públicos de registro e login com JWT")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registrar novo usuário e retornar token JWT")
    public AuthResponse register(@Valid @RequestBody AuthRequest request) {
        if (usuarioRepository.findByEmail(request.email()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail já cadastrado");
        }
        Usuario novo = new Usuario(request.email(), passwordEncoder.encode(request.senha()));
        usuarioRepository.save(novo);
        return new AuthResponse(jwtService.gerarToken(novo.getEmail()), novo.getEmail());
    }

    @PostMapping("/login")
    @Operation(summary = "Autenticar usuário e gerar token JWT")
    public AuthResponse login(@Valid @RequestBody AuthRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(request.email())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciais inválidas"));

        if (!passwordEncoder.matches(request.senha(), usuario.getSenha())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciais inválidas");
        }
        return new AuthResponse(jwtService.gerarToken(usuario.getEmail()), usuario.getEmail());
    }
}
