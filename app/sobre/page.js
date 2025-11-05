import Section from "../../components/Section";
import Card from "../../components/Card";

const tecnologias = [
  "React",
  "Next.js (App Router)",
  "JavaScript (ES6+)",
  "CSS com estilos globais e layout responsivo",
  "Componentização e reutilização de layout (Navbar, Footer, Section, Card)",
  "Integração com API pública (GitHub REST API)",
  "Hooks do React (useState, useEffect)",
];

export default function SobrePage() {
  return (
    <Section
      title="Sobre este portfólio"
      subtitle="Saiba quais tecnologias e conceitos foram utilizados para desenvolver este App."
    >
      <Card title="Resumo do projeto">
        <p>
          Este portfólio foi desenvolvido utilizando <strong>React</strong> e{" "}
          <strong>Next.js</strong>, seguindo o padrão de componentes
          reutilizáveis. O objetivo é apresentar minha mini bio de forma mais
          completa, com páginas separadas para cada parte da minha trajetória.
        </p>
      </Card>

      <br />

      <Card title="Tecnologias e módulos utilizados">
        <ul
          style={{
            marginTop: "0.75rem",
            paddingLeft: "1.2rem",
            lineHeight: 1.6,
          }}
        >
          {tecnologias.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </Section>
  );
}
