"use client";

import { useEffect, useState } from "react";
import Section from "../../components/Section";
import Card from "../../components/Card";

export default function ProjetosPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarRepositorios() {
      try {
        const [resAlexis, resAdota] = await Promise.all([
          fetch("https://api.github.com/users/AlexisMiller-ai/repos"),
          fetch("https://api.github.com/users/AdotaAi/repos"),
        ]);

        if (!resAlexis.ok || !resAdota.ok) {
          throw new Error("Erro ao buscar projetos no GitHub");
        }

        const dadosAlexis = await resAlexis.json();
        const dadosAdota = await resAdota.json();

        const reposEspecificos = ["Portf-lio-site", "MoneyMinds-PROJETO"];

        const todos = [...dadosAlexis, ...dadosAdota];

        const filtrados = todos

          .filter((repo) => !repo.fork)

          .filter(
            (repo) =>
              reposEspecificos.includes(repo.name) ||
              repo.owner?.login?.toLowerCase() === "adotaai"
          )

          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime()
          );

        setRepos(filtrados);
      } catch (e) {
        console.error(e);
        setErro("Não foi possível carregar os projetos agora.");
      } finally {
        setLoading(false);
      }
    }

    carregarRepositorios();
  }, []);

  return (
    <Section
      title="Projetos Desenvolvidos"
      subtitle="Projetos reais hospedados no GitHub"
    >
      {loading && <p>Carregando projetos...</p>}

      {erro && <p style={{ color: "#f97373" }}>{erro}</p>}

      {!loading && !erro && repos.length === 0 && (
        <p>Não encontrei projetos públicos correspondentes no momento.</p>
      )}

      {!loading &&
        !erro &&
        repos.map((repo) => (
          <Card
            key={repo.id}
            title={repo.name}
            meta={`Owner: ${repo.owner?.login} • ⭐ ${
              repo.stargazers_count
            } • Linguagem principal: ${repo.language || "Não informada"}`}
          >
            {repo.description && (
              <p style={{ marginBottom: "0.5rem" }}>{repo.description}</p>
            )}

            <a
              className="btn"
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
            >
              Ver no GitHub
            </a>
          </Card>
        ))}
    </Section>
  );
}
