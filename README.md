# Full Cycle 3.0 — Desafios do Curso

Este repositório reúne os projetos desenvolvidos durante o curso Full Cycle 3.0, organizados em diretórios independentes, cada um correspondente a um desafio proposto ao longo do curso.

Cada diretório contém o código-fonte, os arquivos de configuração e um README próprio com as respectivas instruções de execução.

## Módulo Docker

### Desafio 1 — Docker com Go

**Diretório:** [docker-desafio](./docker-desafio)

- Tamanho final da imagem: **645 kB**.
- Imagem publicada no Docker Hub.

### Desafio 2 — Nginx como Proxy Reverso com Node.js

**Diretório:** [docker-desafio-com-nodejs](./docker-desafio-com-nodejs)

Construção de um ambiente integrado utilizando Docker Compose, composto por:

- **Nginx:** proxy reverso.
- **Node.js:** aplicação web desenvolvida com Express.
- **MySQL:** armazenamento dos registros.


Todo o ambiente é inicializado automaticamente com o comando `docker compose up`.

