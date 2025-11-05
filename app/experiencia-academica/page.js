import Section from "../../components/Section";
import Card from "../../components/Card";

const experiencias = [
  {
    curso: "Sistemas para Internet",
    instituicao: "Instituição de Ensino Superior em Recife - PE",
    periodo: "2024 - atual",
    detalhes: [
      "Formação focada em desenvolvimento web, arquitetura de aplicações e tecnologias para internet.",
      "Participação em projetos integradores envolvendo front-end, back-end e modelagem de dados.",
      "Estudos com foco em Java, React, Next.js e boas práticas de desenvolvimento.",
    ],
  },
];

export default function ExperienciaAcademicaPage() {
  return (
    <Section
      title="Experiência Acadêmica"
      subtitle="Minha trajetória na área de tecnologia e formação em desenvolvimento."
    >
      {experiencias.map((exp) => (
        <Card
          key={exp.curso}
          title={exp.curso}
          meta={`${exp.instituicao} • ${exp.periodo}`}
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
