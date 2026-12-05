# Sistema de Catálogo de Livros — Trabalho Final Frameworks Web II

Aplicação Full Stack desenvolvida com Spring Boot (API RESTful, Spring Data JPA, H2, Spring Security + JWT e Swagger/OpenAPI) e React.js (React Router, Axios e Material-UI) para gerenciamento de livros e categorias.

## Integrantes do Grupo
- Matheus Henrique da Silva Ferreira

## Vídeo de Demonstração
- [Assista à demonstração no YouTube / Google Drive] https://drive.google.com/drive/folders/1KT9iQB0WE7SDTQTOI5gKmyroq7BTQ3c-?usp=sharing

---

## Funcionalidades Implementadas
- Autenticação e Segurança (JWT): Registro (`/auth/register`) e Login (`/auth/login`) públicos com geração de token JWT e proteção das rotas da API (`/api/**`).
- CRUD Completo de Livros e Categorias: Criação, listagem, edição e exclusão de livros vinculados a categorias (`@ManyToOne`).
- Documentação Interativa (Swagger): Todos os endpoints documentados com `springdoc-openapi`.
- Interface React: Roteamento protegido com `react-router-dom`, interceptors no `axios` para envio automático do token `Bearer`, componentização e feedback visual de carregamento e erros.

---

## Como Executar Localmente

### Pré-requisitos
- Java 25+ e Maven
- Node.js 18+ e npm

### 1. Executando o Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run