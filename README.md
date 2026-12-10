# BookNetwork

BookNetwork é uma rede social de livros: catálogo de livros, empréstimo/compartilhamento entre
usuários e avaliação de leituras. O frontend é construído em Angular; hoje os dados são mockados
(sem backend), com integração a uma API real planejada para uma fase futura.

## Stack

- **Angular 22** — standalone components (sem `NgModule`), zoneless (detecção de mudanças via
  Signals, sem `zone.js`).
- **TypeScript**
- **Bootstrap 5** + Font Awesome — UI.
- **Vitest** — testes unitários.

## Funcionalidades

- [x] Listagem de livros.
- [ ] Cadastro e edição de livros (Reactive Forms).
- [ ] Empréstimo/compartilhamento de livros entre usuários.
- [ ] Avaliação de livros.
- [ ] Integração com backend real (API HTTP).

## Pré-requisitos

- Node.js (compatível com Angular 22).
- npm.

## Instalação

```bash
npm install
```

## Como rodar em desenvolvimento

```bash
npm start
```

Abra `http://localhost:4200/` no navegador. A aplicação recarrega automaticamente ao salvar
alterações nos arquivos-fonte.

## Build de produção

```bash
npm run build
```

Os artefatos de build vão para a pasta `dist/`.

## Testes

### Testes unitários

Rodados com [Vitest](https://vitest.dev/):

```bash
npm test
```

### Testes end-to-end

Ainda não configurados neste projeto.

## Estrutura do projeto

```
src/app/
  book.ts            # modelo (interface) Book
  book-service.ts     # BookService — fonte dos dados de livros
  book-list/           # componente de listagem de livros
```
