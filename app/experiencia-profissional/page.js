import Section from "../../components/Section";
import Card from "../../components/Card";

const experienciasProf = [
  {
    cargo: "Editor de Vídeo / Social Media",
    empresa: "Empresa de gestão contábil",
    periodo: "2023 - atual",
    detalhes: [
      "Edição de vídeos para redes sociais e campanhas institucionais.",
      "Criação de conteúdos otimizados para Instagram e outras plataformas.",
      "Ajuste de materiais para diferentes formatos e públicos.",
    ],
  },
  {
    cargo: "Apoio em Marketing Digital",
    empresa: "Exclusive Beauty (distribuidora de produtos de beleza)",
    periodo: "2024 - atual",
    detalhes: [
      "Apoio em ações de divulgação de eventos e campanhas.",
      "Criação de conteúdos e roteiros para redes sociais.",
      "Organização de materiais para relacionamento com parceiros e clientes.",
    ],
  },
  {
    cargo: "Atendimento ao Cliente e Tráfego Pago",
    empresa: "Negócio familiar de montagem de móveis",
    periodo: "2022 - 2023",
    detalhes: [
      "Atendimento a clientes e organização de demandas de serviços.",
      "Criação de anúncios no Instagram e Google para captação de novos clientes.",
      "Apoio geral nas decisões relacionadas à presença digital.",
    ],
  },
];

export default function ExperienciaProfissionalPage() {
  return (
    <Section
      title="Experiência Profissional"
      subtitle="Algumas das experiências que contribuíram para meu desenvolvimento prático."
    >
      {experienciasProf.map((exp) => (
        <Card
          key={exp.cargo + exp.empresa}
          title={exp.cargo}
          meta={`${exp.empresa} • ${exp.periodo}`}
        >
          <ul style={{ paddingLeft: "1.2rem", lineHeight: 1.6 }}>
            {exp.detalhes.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Card>
      ))}
    </Section>
  );
}
