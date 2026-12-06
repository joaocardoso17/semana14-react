import { useEffect, useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { fetchUsers } from "../services/api.js";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setError("");

    fetchUsers({ signal: controller.signal })
      .then((data) => {
        setUsers(data);
        setStatus("success");
      })
      .catch((requestError) => {
        if (requestError.name === "AbortError") return;
        setError(requestError.message);
        setStatus("error");
      });

    return () => controller.abort();
  }, [reloadKey]);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");

    return users.filter((user) =>
      [user.name, user.email, user.company.name].some((value) =>
        value.toLocaleLowerCase("pt-BR").includes(normalizedSearch),
      ),
    );
  }, [search, users]);

  return (
    <section>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Diretório
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Usuários
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Pessoas e empresas carregadas diretamente da API.
          </p>
        </div>
        <label className="w-full sm:max-w-xs">
          <span className="sr-only">Buscar por nome, e-mail ou empresa</span>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar pessoas ou empresas..."
            type="search"
            value={search}
          />
        </label>
      </div>

      {status === "loading" && (
        <p aria-live="polite" className="mt-10 text-slate-600 dark:text-slate-400">
          Carregando usuários...
        </p>
      )}

      {status === "error" && (
        <Card className="mt-10 border-rose-200 dark:border-rose-900">
          <h2 className="font-bold text-rose-700 dark:text-rose-300">
            Não foi possível carregar os usuários
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{error}</p>
          <Button
            className="mt-5"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Tentar novamente
          </Button>
        </Card>
      )}

      {status === "success" && (
        <>
          <p aria-live="polite" className="mt-8 text-sm text-slate-500 dark:text-slate-400">
            {filteredUsers.length}{" "}
            {filteredUsers.length === 1 ? "pessoa encontrada" : "pessoas encontradas"}
          </p>
          {filteredUsers.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredUsers.map((user) => (
                <Card key={user.id} className="transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet-100 font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                      {user.name
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-bold">{user.name}</h2>
                      <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                        {user.company.name}
                      </p>
                    </div>
                  </div>
                  <a
                    className="mt-5 block truncate text-sm text-violet-700 hover:underline dark:text-violet-300"
                    href={`mailto:${user.email}`}
                  >
                    {user.email}
                  </a>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {user.address.city}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-4 text-slate-600 dark:text-slate-400">
              Nenhum usuário corresponde à busca. Tente outro nome ou empresa.
            </Card>
          )}
        </>
      )}
    </section>
  );
}
