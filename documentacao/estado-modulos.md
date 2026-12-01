# Estado dos Módulos — EnfTreino

> **Aviso educativo:** Este projeto utiliza exclusivamente dados e cenários fictícios para fins de aprendizagem e treinamento em enfermagem. Não substitui aulas, supervisão docente nem protocolos clínicos ou institucionais.

## Situação atual por módulo

* **enftreino-web (React + Vite):** estrutura modular em `codigo/` com dados centralizados em `codigo/dados/dadosConteudo.js`, serviços em `codigo/servicos/treinoServico.js`, páginas e componentes com identidade visual em tons de azul, verde-água e branco. Build de produção (`vite build`) validado.
* **enftreino-api (Java + Spring Boot):** estrutura base inicializada no monorepo para suporte futuro de endpoints educativos/demonstrativos.
* **enftreino-mobile:** estrutura inicializada com `AppMobile.js`, `conteudoMobile.js` e `temaMobile.js` para conteúdos demonstrativos.
* **enftreino-desktop:** estrutura base inicializada no monorepo para futura avaliação de empacotamento desktop.
* **firebase:** diretório reservado e inicializado no monorepo para configurações futuras do ambiente de demonstração.