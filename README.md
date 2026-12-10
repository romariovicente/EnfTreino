# 🩺 EnfTreino — Aplicativo de Aprendizagem e Treinamento em Enfermagem

O **EnfTreino** é um projeto integrador desenvolvido por estudantes do curso Técnico em Enfermagem, com foco em aprendizagem, prática simulada e apoio educacional na área da saúde. A proposta é reunir conteúdos, orientações, listas de verificação, situações simuladas, questionários e acompanhamento do progresso em um aplicativo de fácil utilização.

O projeto será desenvolvido de forma colaborativa, com código-fonte versionado no **GitHub** e programação realizada principalmente no **Visual Studio Code (VS Code)**.

> **Nome oficial:** EnfTreino  
> **Idioma do aplicativo e da documentação:** Português do Brasil  
> **Identidade visual aprovada pela turma:** azul, verde-água e branco, com aparência moderna, organizada, acolhedora e adequada à área da saúde.

---

## 1. Objetivos do projeto

- Reunir materiais de aprendizagem relacionados à formação em Enfermagem.
- Apresentar orientações sobre comunicação clara e segura.
- Oferecer listas de verificação para apoiar o estudo da passagem de plantão.
- Criar simulações educativas com situações fictícias e alternativas de resposta.
- Aplicar questionários de múltipla escolha para revisar os conteúdos.
- Acompanhar pontuação, atividades concluídas e evolução do estudante.
- Permitir que o estudante salve conteúdos nos favoritos.
- Organizar o projeto para que os integrantes da equipe possam desenvolver diferentes partes sem perder a integração.

### Limites de utilização

O EnfTreino é uma ferramenta **educacional**. As simulações devem utilizar personagens e situações inteiramente fictícios. O aplicativo não substitui aulas, supervisão de professores, protocolos institucionais, orientação profissional ou avaliação clínica. Na versão de aprendizagem, não devem ser inseridos dados reais de pacientes, prontuários, fotografias, documentos, CPF ou informações de saúde identificáveis.

---

## 2. Identidade visual e organização das telas

A identidade visual aprovada pela turma será mantida em todas as telas. A interface deverá priorizar boa leitura, navegação simples, textos objetivos, botões claros e adaptação para celulares e computadores.

### Paleta visual

| Elemento | Diretriz |
| :--- | :--- |
| Cor principal | Azul, com predominância de azul-petróleo |
| Cor complementar | Verde-água / turquesa |
| Fundo e áreas de leitura | Branco e tons claros |
| Cartões | Cantos arredondados, espaçamento confortável e informações organizadas |
| Ícones | Simples, consistentes e relacionados à aprendizagem e à saúde |
| Navegação | Barra inferior nas telas principais, adaptada ao tamanho da tela |

### As dez telas aprovadas

| Nº | Tela | Conteúdo e finalidade |
| :-: | :--- | :--- |
| 1 | **Abertura** | Exibição da marca EnfTreino e do slogan do aplicativo. |
| 2 | **Entrar e criar conta** | Área de acesso e cadastro do estudante. Na primeira demonstração, poderá utilizar acesso ilustrativo. |
| 3 | **Início** | Dica do dia, atalhos para as atividades e resumo do progresso. |
| 4 | **Comunicação na prática** | Orientações educativas sobre comunicação clara, objetiva e respeitosa. |
| 5 | **Lista de verificação** | Conferência de informações em uma passagem de plantão simulada. |
| 6 | **Simulação** | Apresentação de uma situação fictícia com alternativas de ação e explicação educativa. |
| 7 | **Questionário** | Perguntas de múltipla escolha para revisar os conteúdos estudados. |
| 8 | **Meu progresso** | Pontuação, atividades concluídas e desempenho do estudante. |
| 9 | **Favoritos** | Conteúdos que o estudante salvou para consultar novamente. |
| 10 | **Perfil** | Informações da conta e preferências do estudante. |
| 11 | **EnfTreino I.A** | Pesquisa assistida por IA (gemini-3.5-flash-lite) para dúvidas teóricas e cenários educativos fictícios, com opção de salvar resumos em Meu progresso. |

### Navegação principal

A barra inferior das telas principais terá cinco áreas:

1. **Início** — página principal e atalhos.
2. **Aprender** — conteúdos, orientações e materiais.
3. **Praticar** — listas de verificação, simulações e questionários.
4. **Progresso** — pontuação e atividades concluídas.
5. **Perfil** — conta e preferências.

A área **Favoritos** poderá ser acessada pela página Início ou pela área Aprender. A tela de abertura e a tela de acesso serão exibidas antes da navegação principal.

---

## 3. Tecnologias previstas

A arquitetura foi planejada para permitir uma primeira versão Web e, em etapas posteriores, versões para dispositivos móveis e computadores.

| Parte do projeto | Tecnologia prevista | Responsabilidade |
| :--- | :--- | :--- |
| Aplicativo Web | JavaScript, React e Vite | Construção das telas e navegação no navegador. |
| Servidor e API | Java 21 e Spring Boot | Regras de negócio e comunicação entre a interface e os serviços. |
| Aplicativo Android e iOS | React Native e Expo | Reutilização da lógica e criação das versões móveis. |
| Aplicativo para computador | Electron | Empacotamento da interface para Windows, macOS e Linux. |
| Autenticação e banco de dados | Firebase Authentication e Cloud Firestore | Login com Google e armazenamento do histórico de estudos no plano Spark. |
| Assistente educativo com IA | Firebase AI Logic (Gemini 3.5 Flash-Lite) | Apoio teórico em cenários fictícios, sem diagnóstico ou prescrição clínica. |
| Arquivos de aprendizagem | Firebase Storage | Armazenamento de materiais, conforme necessidade e limites do serviço. |
| Vídeo-aulas | YouTube, com vídeos não listados quando apropriado | Exibição de vídeos educativos incorporados ao aplicativo. |
| Repositório e colaboração | Git e GitHub | Histórico de alterações, organização do código e trabalho em equipe. |
| Ambiente de desenvolvimento | Visual Studio Code | Edição, execução e depuração do projeto. |

### Hospedagem e custos

A equipe pretende priorizar opções gratuitas ou de baixo custo, como GitHub Pages para a versão Web estática e serviços do Google/Firebase quando forem adequados. **Não se deve considerar custo zero garantido:** limites gratuitos, exigências de faturamento, disponibilidade por região e condições dos provedores podem mudar. Antes de ativar serviços em nuvem, a equipe deverá conferir as condições atuais, configurar alertas de orçamento quando disponíveis e evitar habilitar recursos pagos sem autorização.

O GitHub Pages hospeda arquivos estáticos da interface Web; ele não executa o servidor Java. A API Java precisará de uma hospedagem compatível, escolhida e configurada em uma etapa própria.

### Sobre os vídeos

Os vídeos educativos poderão ser incorporados a partir do YouTube. Um vídeo **não listado** não aparece normalmente nas pesquisas públicas, mas qualquer pessoa que tenha o link poderá acessá-lo. A equipe deverá publicar apenas materiais autorizados e adequados ao projeto.

---

## 4. Estrutura de pastas do repositório

O repositório principal terá o nome **`enftreino`**. A estrutura abaixo é o plano de organização do projeto; algumas pastas e arquivos serão criados gradualmente durante o desenvolvimento.

```text
enftreino/
│
├── .github/
│   └── workflows/
│       └── publicar-web.yml             # Publicação automatizada da versão Web
│
├── documentacao/
│   ├── arquitetura.md                   # Organização técnica do aplicativo
│   ├── banco-de-dados.md                # Coleções e campos do banco de dados
│   ├── seguranca-e-lgpd.md              # Cuidados de segurança e privacidade
│   └── guia-da-equipe.md                # Orientações para colaboração
│
├── enftreino-api/                       # Servidor e API em Java
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── enftreino/
│   │       │           ├── configuracao/
│   │       │           ├── controle/
│   │       │           ├── modelo/
│   │       │           ├── seguranca/
│   │       │           └── servico/
│   │       └── resources/
│   │           └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── enftreino-web/                       # Aplicativo Web em React
│   ├── public/                          # Imagens e arquivos públicos
│   ├── codigo/
│   │   ├── recursos/
│   │   │   ├── imagens/
│   │   │   └── icones/
│   │   ├── componentes/
│   │   │   ├── NavegacaoInferior/
│   │   │   ├── Cartoes/
│   │   │   ├── Botoes/
│   │   │   └── BarraDeProgresso/
│   │   ├── paginas/
│   │   │   ├── Abertura/
│   │   │   ├── Acesso/
│   │   │   ├── Inicio/
│   │   │   ├── Comunicacao/
│   │   │   ├── ListaDeVerificacao/
│   │   │   ├── Simulacao/
│   │   │   ├── Questionario/
│   │   │   ├── Progresso/
│   │   │   ├── Favoritos/
│   │   │   └── Perfil/
│   │   ├── servicos/
│   │   ├── dados/
│   │   ├── estilos/
│   │   ├── navegacaoApp.js
│   │   ├── App.jsx
│   │   ├── App.test.mjs
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── enftreino-mobile/                    # Aplicativo Android e iOS
│   ├── app/                             # Rotas e telas do Expo
│   ├── recursos/
│   └── package.json
│
├── enftreino-desktop/                  # Aplicativo para computadores
│   ├── main.js
│   ├── recursos/
│   └── package.json
│
├── firebase/                           # Configurações do Firebase
│   ├── firestore.rules
│   ├── storage.rules
│   └── firebase.json
│
├── .gitignore                           # Arquivos que não devem ser enviados ao GitHub
└── README.md                            # Documentação principal do EnfTreino
```

> **Nota sobre nomes técnicos:** os nomes próprios do projeto, das pastas criadas pela equipe, das telas, das classes, das funções, das variáveis, dos comentários e dos textos de interface devem ser escritos em português, sem acentos nos identificadores de código. Alguns nomes exigidos ou convencionalmente utilizados pelas ferramentas serão mantidos, como `.github`, `workflows`, `src` na estrutura Java/Maven, `package.json`, `pom.xml`, `Dockerfile`, `main.jsx`, `main.js`, `App.jsx`, `vite.config.js`, `application.properties`, `firestore.rules` e `storage.rules`.

---

## 5. Organização do aplicativo Web

A primeira versão funcional será desenvolvida em `enftreino-web`. Ela servirá para validar a identidade visual, a navegação e as funcionalidades educativas antes da expansão para as outras plataformas.

### Responsabilidade das principais pastas

| Pasta ou arquivo | Responsabilidade |
| :--- | :--- |
| `recursos/` | Imagens, ícones e outros recursos visuais. |
| `componentes/` | Elementos reutilizáveis, como botões, cartões e navegação. |
| `paginas/` | As dez telas aprovadas pela turma. |
| `servicos/` | Comunicação com a API e, futuramente, com o Firebase. |
| `dados/` | Conteúdos fictícios utilizados durante a demonstração. |
| `estilos/` | Cores, tipografia, espaçamentos e regras visuais. |
| `App.jsx` | Organização geral das telas e da navegação. |
| `main.jsx` | Ponto de entrada da aplicação React. |

### Regras de desenvolvimento da interface

- A interface deverá estar em português do Brasil.
- O visual aprovado pela turma deverá ser mantido nas dez telas.
- A disposição deverá adaptar-se a celulares, tablets e computadores.
- Botões e controles deverão executar ações reais, mesmo que inicialmente utilizem dados demonstrativos.
- As telas deverão apresentar estados de carregamento, conteúdo vazio e mensagens de erro quando necessário.
- Informações demonstrativas deverão ser identificadas como exemplos, sem aparentar serem dados reais.
- A navegação deverá ser consistente e permitir retornar às áreas anteriores.

---

## 6. Organização do servidor e da API

O módulo `enftreino-api` será desenvolvido com Java 21 e Spring Boot. Sua função será centralizar regras de negócio e disponibilizar os dados educacionais para as interfaces.

### Áreas previstas no servidor

| Área | Responsabilidade |
| :--- | :--- |
| `configuracao/` | Configurações gerais, conexão com serviços e regras de acesso. |
| `controle/` | Recebimento das requisições da aplicação. |
| `modelo/` | Representação das informações utilizadas pelo sistema. |
| `seguranca/` | Autenticação, autorização e controles de proteção. |
| `servico/` | Regras de negócio e processamento das atividades. |

### Endereços da API previstos

| Endereço | Finalidade |
| :--- | :--- |
| `/api/usuarios` | Cadastro e consulta dos dados básicos da conta. |
| `/api/conteudos` | Listagem dos materiais de aprendizagem. |
| `/api/listas-verificacao` | Consulta das listas de verificação educativas. |
| `/api/simulacoes` | Consulta das situações fictícias de treinamento. |
| `/api/questionarios` | Consulta das perguntas e alternativas. |
| `/api/progresso` | Registro das atividades concluídas e da pontuação. |
| `/api/favoritos` | Inclusão e remoção de conteúdos favoritos. |

Esses endereços são propostas de organização e somente estarão disponíveis depois que os respectivos recursos forem programados.

---

## 7. Organização dos dados educacionais

Quando o banco de dados for integrado, as coleções do Firestore poderão seguir nomes em português. A estrutura abaixo é uma proposta inicial e deverá ser revisada pela equipe antes da implementação.

| Coleção | Informações previstas |
| :--- | :--- |
| `usuarios` | Identificador, nome, e-mail, tipo de usuário e data de criação. |
| `conteudos` | Título, descrição, categoria, endereço do vídeo ou material e público-alvo. |
| `listas_verificacao` | Título, descrição, itens de conferência e estado de publicação. |
| `simulacoes` | Título, contexto fictício, alternativas, resposta esperada e justificativa educativa. |
| `questionarios` | Título, categoria, perguntas, alternativas e respostas corretas. |
| `tentativas_questionarios` | Usuário, questionário respondido, pontuação e data da tentativa. |
| `favoritos` | Usuário, conteúdo salvo e data em que foi salvo. |
| `progresso` | Usuário, atividade, situação de conclusão, pontuação e data de atualização. |
| `registros_auditoria` | Ação realizada, usuário responsável, recurso relacionado e data. |

### Privacidade desde o início

O projeto deve armazenar apenas os dados necessários ao funcionamento educacional. Não serão criadas funcionalidades de prontuário ou cadastro clínico de pacientes na versão proposta. As simulações usarão exclusivamente dados fictícios. Caso a proposta seja alterada futuramente, qualquer tratamento de dados pessoais ou de saúde exigirá análise específica, autorização institucional e medidas adequadas à LGPD.

---

## 8. Segurança e proteção de dados

A segurança será trabalhada desde a organização inicial do código. Os controles abaixo representam requisitos planejados, e não recursos que já estejam implementados.

### Proteção da comunicação

- Utilizar HTTPS nos ambientes publicados.
- Manter certificados válidos e configurações seguras de transporte.
- Restringir o CORS aos endereços autorizados da aplicação.
- Não expor chaves privadas, senhas ou credenciais no código-fonte.

### Acesso e permissões

- Implementar autenticação antes de liberar áreas que exigem conta.
- Definir permissões por tipo de usuário, como `ESTUDANTE`, `INSTRUTOR` e `ADMINISTRADOR`.
- Validar as permissões no servidor, e não apenas esconder botões na interface.
- Validar e limitar os dados recebidos pela API.
- Implementar proteção contra tentativas excessivas de acesso e requisições automatizadas.

### Proteção do banco de dados

- Criar regras restritivas no Firestore e no armazenamento de arquivos.
- Evitar acesso público a dados de contas.
- Registrar operações importantes com o mínimo de informação necessário.
- Guardar credenciais em configurações protegidas do ambiente de hospedagem.
- Revisar dependências e corrigir vulnerabilidades identificadas.

### Boas práticas no GitHub

- Manter o arquivo `.gitignore` atualizado.
- Nunca enviar arquivos de credenciais, chaves de serviço ou arquivos `.env` com segredos.
- Ativar, quando disponível no repositório, recursos como Dependabot e verificação de segredos.
- Revisar alterações antes de incorporá-las à versão principal.

A equipe utilizará como referências de boas práticas a LGPD e o OWASP Top 10. A conformidade legal e a segurança efetiva dependem de implementação, testes, revisão e manutenção contínuos; não são garantidas apenas pela escolha das tecnologias.

---

## 9. Padrão de programação em português

Para facilitar a participação dos estudantes, os nomes criados pela equipe deverão ser claros e escritos em português. Em identificadores de código, não devem ser usados espaços, acentos ou caracteres especiais.

### Exemplo em JavaScript

```javascript
function calcularProgresso(pontos, total) {
    if (total <= 0) {
        return 0;
    }

    return (pontos / total) * 100;
}

const nomeEstudante = "Estudante de demonstração";
const atividadesConcluidas = 4;
```

### Exemplo de organização de componentes

```text
componentes/
├── BotaoPrincipal/
├── CartaoDeConteudo/
├── NavegacaoInferior/
└── IndicadorDeProgresso/
```

### Padrão de escrita

- Textos apresentados ao usuário: português do Brasil, com acentuação correta.
- Pastas, arquivos, variáveis e funções criados pela equipe: português, sem acentos nos identificadores.
- Classes Java: nomes em português, iniciados com letra maiúscula.
- Componentes React: nomes em português, iniciados com letra maiúscula.
- Comentários: explicar em português a finalidade de trechos importantes.
- Siglas e nomes próprios de tecnologias: manter a grafia oficial, como Java, JavaScript, React, Firebase, Git, GitHub, API e LGPD.

---

## 10. Como abrir e executar no Visual Studio Code

### Ferramentas necessárias para a primeira etapa

- Git instalado no computador.
- Node.js em uma versão compatível com a versão escolhida do Vite.
- Visual Studio Code.
- Acesso ao repositório do EnfTreino no GitHub.

Java 21 e Maven serão necessários quando a equipe iniciar o desenvolvimento do servidor. As ferramentas de Android/iOS serão configuradas na etapa do aplicativo móvel.

### Baixar o projeto

No terminal, execute:

```bash
git clone ENDERECO_DO_REPOSITORIO
cd enftreino
code .
```

Substitua `ENDERECO_DO_REPOSITORIO` pelo endereço real do repositório criado no GitHub.

### Executar a versão Web

Depois que a aplicação React estiver criada dentro de `enftreino-web`, execute:

```bash
cd enftreino-web
npm install
npm run dev
```

O terminal mostrará o endereço local para abrir a aplicação no navegador. Os comandos dependem da existência do arquivo `package.json` e dos scripts configurados no projeto.

---

## 11. Trabalho colaborativo da equipe

Para reduzir conflitos, cada integrante deverá trabalhar em uma tarefa ou área definida pela equipe. Antes de alterar arquivos, deverá atualizar sua cópia do repositório.

### Organização sugerida

| Frente de trabalho | Responsabilidades |
| :--- | :--- |
| Coordenação e integração | Organizar tarefas, revisar entregas e integrar as partes do projeto. |
| Interface e identidade visual | Construir as telas, cores, cartões, ícones e navegação. |
| Conteúdos educativos | Preparar textos de comunicação, materiais e orientações de estudo. |
| Listas e simulações | Elaborar listas de verificação e situações fictícias de aprendizagem. |
| Questionários e progresso | Organizar perguntas, alternativas, pontuação e acompanhamento. |
| Servidor e dados | Preparar API, autenticação e banco de dados nas etapas previstas. |
| Testes e documentação | Testar recursos, registrar problemas e atualizar este documento. |

A distribuição nominal das tarefas será definida pela turma e registrada no planejamento da equipe.

### Sugestão de nomes para ramificações

- `funcionalidade/tela-inicio`
- `funcionalidade/questionarios`
- `correcao/navegacao`
- `documentacao/atualizar-readme`

As alterações deverão ser enviadas por solicitação de integração (*pull request*) para revisão antes de entrar na versão principal.

---

## 12. Etapas de desenvolvimento

As etapas abaixo refletem o andamento do projeto **EnfTreino** (ambiente exclusivamente educativo com cenários fictícios; não substitui aulas, supervisão docente nem protocolos clínicos ou institucionais):

- [x] **Etapa 1 — Preparação do repositório:** estrutura do monorepo organizada, documentação inicial criada e repositório sincronizado.
- [x] **Etapa 2 — Base visual:** React e Vite configurados com identidade visual em tons de azul, verde-água e branco e `theme.css` aplicado.
- [x] **Etapa 3 — Telas educativas:** telas demonstrativas implementadas com dados fictícios e aviso educativo.
- [x] **Etapa 4 — Navegação e interações:** fluxo de navegação, filtros de favoritos, lista de verificação, simulação, questionário, tela *Sobre o projeto* e aba **EnfTreino I.A** alinhados em português do Brasil.
- [x] **Etapa 5 — Conteúdo educativo:** textos, cenários fictícios, listas de verificação, questionários e avisos educativos revisados.
- [ ] **Etapa 6 — Servidor e banco de dados:** base demonstrativa de `enftreino-api` (incluindo busca por ID, diretriz do EnfTreino I.A e `PoliticaPrivacidadeEducativa`) e `firebase` iniciada; implementação completa de API, autenticação e persistência pendente.
- [ ] **Etapa 7 — Segurança e testes:** revisão de privacidade (sem dados reais), padronização em UTF-8 sem BOM, build web validado e testes unitários em `node:test` adicionados para web (`treinoServico` e `iaChatService`), mobile e desktop; cobertura completa de testes pendente.
- [ ] **Etapa 8 — Versão móvel:** estrutura demonstrativa em `enftreino-mobile` expandida com `mobileServico.js` (resumo, busca de telas e apoio IA educativo) e testes unitários; aplicação React Native/Expo ainda não implementada.
- [ ] **Etapa 9 — Versão para computador:** estrutura, serviço demonstrativo (`desktopServico.js` com listagem, seleção e apoio IA educativo) e testes unitários preparados em `enftreino-desktop`; empacotamento Electron ainda não implementado.
- [x] **Etapa 10 — Publicação:** versão demonstrativa Web publicada em https://romariovicente.github.io/EnfTreino/ via GitHub Actions e validada no navegador.

---

## 13. Situação atual do projeto

**Situação atual:** versão Web demonstrativa publicada e funcional em https://romariovicente.github.io/EnfTreino/, com monorepo estruturado (`enftreino-web`, `enftreino-mobile`, `enftreino-api`, `enftreino-desktop` e `firebase`), padronizado em **UTF-8 sem BOM**, com testes unitários iniciais em web, mobile e desktop e alinhado em `documentacao/estado-modulos.md`.

**Foco atual:** manter a versão Web estável e avançar nas etapas pendentes (expansão de testes automatizados, API/Firebase e evolução de mobile/desktop).

**Importante:** este projeto tem finalidade exclusivamente educativa e utiliza dados fictícios. Não substitui aulas, supervisão docente nem protocolos clínicos ou institucionais. Consulte `documentacao/termos-de-uso.md` para os termos de uso educativos e limites de utilização.