# Conecta — Catálogo de usuários

Entrega parcial de um mini projeto desenvolvido com React. O aplicativo apresenta uma estrutura organizada, navegação entre páginas, integração com uma API pública e preferência de tema persistida no navegador.

## Escopo

- **Início:** apresentação do projeto e acesso ao catálogo.
- **Usuários:** listagem de usuários do JSONPlaceholder, com busca por nome, e-mail ou empresa e tratamento de carregamento e erro.
- **Sobre:** descrição do projeto e da organização das pastas.
- **Tema:** alternância entre claro e escuro disponível em todas as páginas; a preferência é salva em `localStorage`.

## Tecnologias

- React e Vite
- React Router DOM
- Tailwind CSS
- Context API
- JSONPlaceholder (`https://jsonplaceholder.typicode.com/users`)

## Organização

```text
src/
├── components/  # Button, Card, Header, Footer e Layout
├── contexts/    # estado compartilhado do tema
├── hooks/       # hooks reutilizáveis, como useTheme
├── pages/       # páginas ligadas às rotas
├── services/    # chamadas à API
├── App.jsx
├── index.css
└── main.jsx
```

## Como executar

Requer Node.js e npm instalados.

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Reflexão

Separar páginas, componentes reutilizáveis e serviços de API reduz o acoplamento e deixa cada parte com uma responsabilidade clara. As páginas organizam o conteúdo de cada rota; componentes como `Button` e `Card` podem ser reaproveitados e atualizados em um único lugar; e os serviços concentram as chamadas externas sem misturar detalhes de rede com a interface. Em um projeto que cresce, essa divisão facilita encontrar código, testar e evoluir funcionalidades sem replicar lógica nem tornar as páginas difíceis de manter.
