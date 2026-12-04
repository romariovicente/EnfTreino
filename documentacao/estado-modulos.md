# Estado dos Módulos — EnfTreino

> **Aviso educativo:** Este projeto utiliza exclusivamente dados e cenários fictícios para fins de aprendizagem e treinamento em enfermagem. Não substitui aulas, supervisão docente nem protocolos clínicos ou institucionais.

## Situação atual por módulo

- **enftreino-web (React + Vite):** protótipo educativo publicado no GitHub Pages (https://romariovicente.github.io/EnfTreino/) via GitHub Actions, com identidade visual em tons de azul, verde-água e branco, telas demonstrativas (incluindo *Sobre o projeto* e filtros de *Favoritos*), testes unitários em `node:test` e build de produção (`vite build`) validado.
- **enftreino-api:** estrutura demonstrativa inicial em `com.enftreino` (`ConfiguracaoEducativa`, `ModuloTreino`, `ModuloTreinoServico`, `StatusApiControle` e `PoliticaPrivacidadeEducativa`) e `application.properties` em UTF-8 sem BOM; ainda sem servidor Spring Boot completo, endpoints HTTP ou integração real com banco de dados.
- **enftreino-mobile:** estrutura demonstrativa inicializada em UTF-8 sem BOM com `AppMobile.js`, `mobileServico.js`, `mobileServico.test.mjs`, `conteudoMobile.js` e `temaMobile.js`; aplicação React Native/Expo ainda não implementada.
- **enftreino-desktop:** estrutura modular em UTF-8 sem BOM com `package.json` (`"type": "module"`), recursos em `recursos/conteudoDesktop.js`, serviço demonstrativo em `servicos/desktopServico.js` e testes unitários em `servicos/desktopServico.test.mjs`; empacotamento Electron ainda não implementado.
- **firebase:** documentação (`README.md`) e `configuracao-demonstrativa.json` em UTF-8 sem BOM para cenários demonstrativos sem dados reais; sem SDK, autenticação ou persistência integrada no aplicativo.