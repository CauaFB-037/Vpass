# Vpass — Password Security Checker

O **Vpass** é uma aplicação web desenvolvida para verificar se uma senha já foi identificada em vazamentos de dados conhecidos. O projeto também oferece análise básica de força de senha e geração de senhas aleatórias.

A aplicação utiliza a API **Have I Been Pwned (Pwned Passwords)** para consultar ocorrências de senhas em bases de dados de vazamentos, aplicando o mecanismo de *k-Anonymity* para reduzir a exposição de informações durante a consulta.

**Acesse a aplicação:** [Vpass — Password Security Checker](https://cauafb-037.github.io/Vpass/)

## Demonstração da interface

<p align="center">
  <strong>Tela principal — Password Checker</strong>
</p>

<p align="center">
  <img src="docs/screenshots/check.png" alt="Tela principal do Vpass" width="850">
</p>

<p align="center">
  <strong>Página About — Sobre o projeto</strong>
</p>

<p align="center">
  <img src="docs/screenshots/about.png" alt="Página About do Vpass" width="850">
</p>

## Funcionalidades

- **Verificação de senhas:** consulta se uma senha aparece em bases de dados de vazamentos conhecidos.
- **Análise de força:** apresenta uma estimativa da força da senha com base em seu comprimento e na variedade de caracteres utilizados.
- **Gerador de senhas:** gera senhas aleatórias de 16 caracteres, utilizando letras maiúsculas, minúsculas, números e símbolos.
- **Visualização de senha:** permite alternar entre exibir e ocultar o conteúdo digitado.
- **Interface responsiva:** adapta a apresentação para diferentes tamanhos de tela.
- **Página informativa:** apresenta explicações sobre o funcionamento da aplicação e os cuidados relacionados à segurança de senhas.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem e organização do código |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS | Estilização da interface |
| React Router DOM | Navegação entre páginas |
| Lucide React | Ícones da aplicação |
| Crypto-JS | Geração do hash SHA-1 |
| Have I Been Pwned API | Consulta de senhas expostas |

## Requisitos

Antes de executar o projeto, é necessário instalar:

- **Node.js:** ambiente de execução JavaScript. Recomenda-se utilizar uma versão LTS compatível com o Vite.
- **npm:** gerenciador de pacotes utilizado para instalar as dependências. É instalado junto com o Node.js.
- **Git (opcional):** necessário caso queira clonar o repositório pelo terminal. Também é possível baixar o projeto diretamente pelo GitHub.

### 1. Instalando o Node.js

Acesse o site oficial:

[https://nodejs.org/](https://nodejs.org/)

Baixe e instale a versão LTS disponível para o seu sistema operacional.

Após a instalação, abra um terminal e verifique se as ferramentas estão disponíveis:

```bash
node -v
npm -v
```

Os dois comandos devem retornar os números das versões instaladas.

## Instalação do projeto

### 2. Obtendo os arquivos

Você pode obter o projeto de duas maneiras:

**Opção A — Download pelo GitHub**

1. Acesse o [repositório do Vpass](https://github.com/CauaFB-037/Vpass).
2. Clique no botão `Code`.
3. Selecione `Download ZIP`.
4. Extraia o arquivo baixado em uma pasta de sua preferência.

**Opção B — Clonando com Git**

Abra o terminal e execute:

```bash
git clone https://github.com/CauaFB-037/Vpass.git
```

Em seguida, entre na pasta do projeto:

```bash
cd Vpass
```

### 3. Instalando as dependências

Com o terminal aberto na pasta raiz do projeto, execute:

```bash
npm install
```

Esse comando utiliza os arquivos `package.json` e `package-lock.json` para instalar as dependências necessárias, incluindo as bibliotecas utilizadas pela aplicação.

Não é necessário instalar React, Vite ou as demais bibliotecas individualmente.

### 4. Executando a aplicação

Após a instalação das dependências, execute:

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento e exibirá um endereço local no terminal, geralmente:

```text
http://localhost:5173/
```

Abra esse endereço no navegador para acessar o Vpass.

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## Outros comandos disponíveis

Além do servidor de desenvolvimento, o projeto disponibiliza os seguintes comandos:

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm run build` | Gera a versão de produção do projeto. |
| `npm run preview` | Permite visualizar localmente a versão gerada pelo build. |
| `npm run lint` | Executa a análise estática do código com ESLint. |

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist`.

## Publicação

O Vpass está hospedado gratuitamente no **GitHub Pages**, utilizando o GitHub Actions para automatizar o processo de publicação.

Sempre que alterações são enviadas para a branch `main`, o workflow configurado no repositório executa as seguintes etapas:

1. Obtém os arquivos do repositório.
2. Instala as dependências do projeto.
3. Executa o build de produção.
4. Prepara os arquivos para hospedagem.
5. Publica a aplicação no GitHub Pages.

A configuração de publicação está localizada em:

```text
.github/workflows/deploy.yml
```

**Link da aplicação:** [https://cauafb-037.github.io/Vpass/](https://cauafb-037.github.io/Vpass/)

## Como funciona a verificação de senhas

O Vpass utiliza a API Pwned Passwords, disponibilizada pelo serviço Have I Been Pwned.

O processo de consulta funciona da seguinte maneira:

1. A senha informada é processada localmente no navegador por meio do algoritmo SHA-1.
2. O hash gerado é dividido em duas partes: os cinco primeiros caracteres e o restante.
3. Somente os cinco primeiros caracteres do hash são enviados à API.
4. A API retorna uma lista de hashes correspondentes ao prefixo informado.
5. A aplicação compara localmente o restante do hash com os resultados recebidos.
6. Caso exista uma correspondência, a aplicação apresenta a quantidade de ocorrências registrada pela API.

Esse mecanismo utiliza o conceito de **k-Anonymity**, permitindo consultar a base de dados sem enviar a senha original ou o hash completo ao serviço.

## Segurança e privacidade

O Vpass foi desenvolvido considerando alguns princípios de privacidade:

- A senha digitada não é armazenada em um banco de dados pelo projeto.
- O processamento inicial da senha acontece no próprio navegador.
- Apenas o prefixo de cinco caracteres do hash SHA-1 é enviado à API para consulta.
- A comparação dos resultados é realizada localmente.
- A aplicação não exige cadastro ou autenticação.

**Importante:** o SHA-1 é utilizado para compatibilidade com o mecanismo de consulta da API, não como método de armazenamento seguro de senhas. Além disso, a consulta depende de um serviço externo e de sua disponibilidade. Uma senha não encontrada na base consultada não significa que ela seja completamente segura ou que nunca tenha sido exposta.

## Estrutura do projeto

```text
Vpass/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docs/
│   └── screenshots/
│       ├── check.png
│       └── about.png
├── public/
│   └── logotipo.png
├── src/
│   ├── components/
│   │   └── PasswordChecker.tsx
│   ├── pages/
│   │   └── About.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── .gitignore
└── README.md
```

## Créditos

Desenvolvido por **Cauã Fontele Brasil**.

- GitHub: [https://github.com/CauaFB-037](https://github.com/CauaFB-037)
- LinkedIn: [https://www.linkedin.com/in/cau%C3%A3-fontele-brasil-b4a87530b/](https://www.linkedin.com/in/cau%C3%A3-fontele-brasil-b4a87530b/)

**API utilizada:** [Have I Been Pwned — Pwned Passwords](https://haveibeenpwned.com/Passwords)

---

Projeto desenvolvido com o objetivo de aplicar conhecimentos de desenvolvimento web, integração com APIs, manipulação de dados e fundamentos de segurança da informação.