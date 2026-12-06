import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.js";
import Button from "./Button.jsx";

const links = [
  { to: "/", label: "Início", end: true },
  { to: "/usuarios", label: "Usuários" },
  { to: "/sobre", label: "Sobre" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <NavLink
          aria-label="Conecta, página inicial"
          className="flex items-center gap-2 text-lg font-black tracking-tight text-slate-900 dark:text-white"
          to="/"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-violet-600 text-sm text-white">
            C
          </span>
          Conecta
        </NavLink>

        <nav aria-label="Navegação principal" className="order-3 w-full sm:order-2 sm:w-auto">
          <ul className="flex items-center gap-1">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                    }`
                  }
                  end={end}
                  to={to}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          aria-label={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
          className="order-2 px-3 sm:order-3"
          onClick={toggleTheme}
          variant="secondary"
        >
          <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          <span className="hidden sm:inline">
            {theme === "light" ? "Tema escuro" : "Tema claro"}
          </span>
        </Button>
      </div>
    </header>
  );
}
