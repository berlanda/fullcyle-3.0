# Full Cycle — Desafio Docker com Go

Projeto desenvolvido para o desafio do módulo de Docker do curso Full Cycle, cujo objetivo é publicar uma imagem Docker de uma aplicação Go com tamanho inferior a 2 MB.

## Docker Hub

https://hub.docker.com/r/rafaelberlanda/golang

## Execução

```bash
docker run rafaelberlanda/golang:rocks
```

Saída esperada:

```text
Full Cycle Rocks!!
```

## Build local

```bash
docker build -t rafaelberlanda/golang:rocks .
```

## Resultado

- Tamanho máximo exigido: **2 MB**
- Tamanho final obtido: **645 kB**
- Estratégia: Multi-stage Build, imagem `scratch` e otimização do binário Go.

## Autor

Rafael de Souza Berlanda