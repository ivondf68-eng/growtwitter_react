# GrowTwitter

Uma aplicação de rede social inspirada no Twitter (X), desenvolvida com React, TypeScript e Redux Toolkit, permitindo a publicação de Tweets, interação entre usuários seguidos e acompanhamento de conteúdos por meio de um feed personalizado.

Links:

- [Repositório](https://github.com/ivondf68-eng/growtwitter_react)
- [Deploy](https://growtwitter-react-five.vercel.app/login)

## Apresentação do projeto

GrowTwitter é um projeto de desenvolvimento web que tem como objetivo construir uma aplicação de rede social, proporcionando aos usuários uma experiência de interação por meio de publicações, respostas, curtidas e relacionamentos entre perfis.

O desenvolvimento foi realizado utilizando React e TypeScript, buscando uma estrutura organizada, reutilizável e preparada para receber novas funcionalidades.

## Principais funcionalidades

- Publicação, respostas e exclusão de Tweets.
- Curtidas e remoção de curtidas.
- Follow e Unfollow entre usuários.
- Feed personalizado com publicações dos usuários seguidos.
- Visualização de perfis e suas publicações.

## Credenciais cadastradas para teste

- Username: growdev@gmail.com
- Password: 123456

## Tecnologias utilizadas

- React 19: biblioteca para construção de interfaces.
- TypeScript: tipagem estática e maior segurança no desenvolvimento.
- Vite: ferramenta de desenvolvimento e build.
- Redux Toolkit: gerenciamento global de estados.
- React Router DOM: gerenciamento de rotas e navegação.
- Material UI (MUI): biblioteca de componentes de interface.
- Styled Components: estilização de componentes.
- Axios: comunicação HTTP com a API.

## Backend

O frontend utiliza uma API própria, desenvolvida separadamente, responsável pelas regras de negócio, autenticação e persistência dos dados.

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JSON Web Token (JWT)

## Arquitetura e organização do projeto

O frontend foi desenvolvido utilizando uma organização baseada na separação de responsabilidades, dividindo a aplicação em componentes, páginas, serviços, modelos, DTOs e gerenciamento de estado.

## Instalação e execução local

Para executar o projeto em ambiente de desenvolvimento, é necessário ter instalado:

- Node.js (versão compatível com as dependências do projeto).
- npm.
- Git.

## 1. Clonar o repositório

```bash
git clone https://github.com/ivondf68-eng/growtwitter_react.git
```

Acessar a pasta do projeto:

```bash
cd GrowTwitter
```

## 2. Instalar as dependências

```bash
npm install
```

## 3. Configurar as variáveis de ambiente

Criar um arquivo .env na raiz do projeto:

```bash
VITE_API_URL=https://api-growtwitter-m7w6.onrender.com/
```

A URL deve corresponder ao endereço em que o backend está sendo executado.

A configuração da API deve utilizar essa variável de ambiente para definir a URL base.

## 4. Executar a aplicação

```bash
npm run dev
```

Após a inicialização, o Vite disponibilizará o endereço local da aplicação, normalmente:

```bash
http://localhost:5173
```

## Boas práticas e organização do desenvolvimento

Durante o desenvolvimento, foram adotadas algumas práticas para facilitar a manutenção e evolução do projeto:

- Reutilização de componentes para evitar duplicação de código.
- Separação entre interface, regras de gerenciamento de estado e comunicação com a API.
- Gerenciamento global de informações com Redux Toolkit.
- Utilização de DTOs para estruturar os dados recebidos e enviados à API.
- Organização das funcionalidades em módulos específicos. 

## Possíveis evoluções (novas versões)

O projeto possui estrutura preparada para receber novas funcionalidades e melhorias, como:

- Edição de perfil.
- Pesquisa de usuários e publicações.
- Melhorias de acessibilidade.
- Melhorias de responsividade.
- Feed separado com tweets de usuários não seguidos.
- Personalização de tema pelo usuário.