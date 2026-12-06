import Card from "../components/Card.jsx";

const structure = [
  ["components", "Elementos de interface reutilizáveis e o layout compartilhado."],
  ["pages", "Conteúdo associado a cada rota da aplicação."],
  ["services", "Comunicação com serviços externos, isolada da interface."],
  ["contexts", "Estado global compartilhado, como a preferência de tema."],
  ["hooks", "Hooks reutilizáveis, como o useTheme."],
];

export default function About() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
        Sobre o projeto
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Uma base organizada para evoluir
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
        O Conecta é um mini projeto de catálogo de usuários. Ele reúne navegação
        com React Router, componentes estilizados com Tailwind CSS, dados do
        JSONPlaceholder e alternância de tema com Context API.
      </p>

      <h2 className="mt-10 text-xl font-bold">Estrutura de pastas</h2>
      <dl className="mt-4 space-y-3">
        {structure.map(([folder, description]) => (
          <Card className="flex flex-col gap-1 sm:flex-row sm:gap-5" key={folder}>
            <dt className="w-32 shrink-0 font-mono font-bold text-violet-700 dark:text-violet-300">
              {folder}/
            </dt>
            <dd className="text-slate-600 dark:text-slate-400">{description}</dd>
          </Card>
        ))}
      </dl>
    </article>
  );
}
