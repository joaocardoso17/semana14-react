import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";

const highlights = [
  {
    number: "01",
    title: "Navegação por rotas",
    description: "Acesse páginas independentes sem perder o layout compartilhado.",
  },
  {
    number: "02",
    title: "Dados de uma API",
    description: "Carregue usuários de uma API pública por meio da camada de serviço.",
  },
  {
    number: "03",
    title: "Tema persistente",
    description: "Alterne entre claro e escuro; sua escolha fica salva neste navegador.",
  },
];

export default function Home() {
  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-3xl bg-violet-950 px-7 py-12 text-white sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 size-96 rounded-full bg-fuchsia-500/20 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-violet-300">
            Projeto final · entrega parcial
          </p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            Pessoas e ideias, conectadas.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-violet-100">
            Um pequeno catálogo para explorar uma estrutura React organizada,
            navegação entre páginas e integração com uma API.
          </p>
          <Link
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-violet-950 transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            to="/usuarios"
          >
            Explorar usuários <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-6">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            O que você encontra
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Uma base pronta para crescer
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.number}>
              <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                {item.number}
              </span>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
