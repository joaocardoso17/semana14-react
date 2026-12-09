# Conecta — Catálogo de usuários

<p align="center">
  Um catálogo responsivo para explorar pessoas, empresas e ideias conectadas.
</p>

<p align="center">
  <a href="https://conecta-coral-two.vercel.app/"><strong>Acessar o deploy</strong></a>
  ·
  <a href="https://github.com/joaocardoso17/semana14-react">Repositório</a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?logo=tailwindcss&logoColor=white">
  <img alt="Status" src="https://img.shields.io/badge/status-em%20desenvolvimento-f59e0b">
</p>

## Sobre o projeto

O **Conecta** é um projeto de estudo construído com React. A aplicação apresenta um catálogo de usuários obtidos do [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) e organiza a interface em páginas e componentes reutilizáveis.

Além de navegar entre Início, Usuários e Sobre, é possível pesquisar pessoas por nome, e-mail ou empresa e alternar entre os temas claro e escuro. A preferência de tema permanece salva no navegador.

## Demonstração

A aplicação publicada é responsiva: o mesmo endereço pode ser acessado em computadores e dispositivos móveis.

- **Deploy:** [conecta-coral-two.vercel.app](https://conecta-coral-two.vercel.app/)
- **Desktop:** [abrir demonstração](https://conecta-coral-two.vercel.app/)
- **Mobile:** [abrir demonstração](https://conecta-coral-two.vercel.app/)

### Capturas de tela

#### Desktop (1440 × 1000)

![Página inicial do Conecta em desktop](docs/screenshots/desktop.png)

#### Mobile (390 × 844)

![Página inicial do Conecta em um dispositivo mobile](docs/screenshots/mobile.png)

## Funcionalidades

- Navegação entre as páginas Início, Usuários e Sobre.
- Listagem de usuários carregada de uma API pública.
- Busca por nome, e-mail ou nome da empresa.
- Estados de carregamento e erro, com opção para tentar novamente.
- Alternância entre tema claro e escuro, com preferência persistida em `localStorage`.
- Layout responsivo para telas grandes e pequenas.

## Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| [React](https://react.dev/) | Construção da interface em componentes |
| [Vite](https://vite.dev/) | Desenvolvimento local e build de produção |
| [React Router DOM](https://reactrouter.com/) | Navegação entre páginas |
| [Tailwind CSS](https://tailwindcss.com/) | Estilização e responsividade |
| Context API | Compartilhamento da preferência de tema |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | API pública de dados de usuários |

## Executar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- npm (incluído com o Node.js)

### Passos

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone https://github.com/joaocardoso17/semana14-react.git
   cd semana14-react
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço local exibido pelo Vite (por padrão, `http://localhost:5173`).

### Outros comandos

```bash
npm run build    # Gera a versão de produção em dist/
npm run preview  # Pré-visualiza localmente a versão de produção
```

## Estrutura do projeto

```text
src/
├── components/  # Componentes reutilizáveis e layout compartilhado
├── contexts/    # Estado compartilhado, como o tema
├── hooks/       # Hooks reutilizáveis
├── pages/       # Páginas associadas às rotas
├── services/    # Integrações com serviços externos
├── App.jsx      # Rotas da aplicação
├── index.css    # Estilos globais e diretivas do Tailwind
└── main.jsx     # Ponto de entrada
```

## Dados

Os dados exibidos no catálogo são fornecidos pelo [JSONPlaceholder](https://jsonplaceholder.typicode.com/). Como se trata de uma API de demonstração, as informações são fictícias e destinadas a testes e aprendizado.
