# Estado dos Módulos — EnfTreino

> **Aviso educativo:** Este projeto utiliza exclusivamente dados e cenários fictícios para fins de aprendizagem e treinamento em enfermagem. Não substitui aulas, supervisão docente nem protocolos clínicos ou institucionais.

## Situação atual por módulo

* **enftreino-web (React + Vite):** estrutura modular em `codigo/` com dados centralizados em `codigo/dados/dadosConteudo.js`, serviços em `codigo/servicos/treinoServico.js`, páginas e componentes com identidade visual em tons de azul, verde-água e branco. Build de produção (`vite build`) validado.
* **enftreino-api (Java + Spring Boot):** estrutura base e classes demonstrativas (`ConfiguracaoEducativa`, `StatusApiControle`, `ModuloTreino`, `ModuloTreinoServico`) e `application.properties` padronizados em UTF-8 sem BOM com foco educativo e dados fictícios.
* **enftreino-mobile:** estrutura inicializada com `AppMobile.js`, `conteudoMobile.js` e `temaMobile.js` em UTF-8 sem BOM para conteúdos demonstrativos.
* **enftreino-desktop:** estrutura base inicializada com `package.json` e `recursos/conteudoDesktop.js` em UTF-8 sem BOM e paleta de referência em azul, verde-água e branco.
* **firebase:** documentação (`README.md`) e `configuracao-demonstrativa.json` em UTF-8 sem BOM para testes locais e cenários demonstrativos sem dados reais.