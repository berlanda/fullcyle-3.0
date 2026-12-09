# Full Cycle — Desafio Nginx com Node.js

Projeto desenvolvido para o desafio do módulo de Docker do curso Full Cycle, utilizando Nginx como proxy reverso, Node.js como aplicação e MySQL para persistência de dados.

## Execução

Na raiz do projeto (`docker-desafio-com-nodejs`), execute:

```bash
docker compose up
```

Não é necessário instalar dependências ou criar tabelas manualmente. Todo o ambiente é configurado automaticamente pelo Docker Compose.

## Acesso à aplicação

http://localhost:8080

A cada acesso, a aplicação insere um nome aleatório no banco de dados e exibe uma página HTML contendo o título **Full Cycle Rocks!** e a lista de todos os nomes cadastrados.

## Tecnologias utilizadas

- Node.js e Express
- Nginx
- MySQL 8.4
- Docker e Docker Compose

## Autor

Rafael de Souza Berlanda