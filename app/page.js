import Section from "../components/Section";
import Card from "../components/Card";

export default function HomePage() {
  return (
    <Section
      title="Olá, eu sou Alexis Gonçalves 👋"
      subtitle="Desenvolvedor em formação, atuando com tecnologia, criação de conteúdo e experiências digitais."
    >
      <Card>
        <p>
          Este site é meu currículo / portfólio desenvolvido em{" "}
          <strong>React</strong> e <strong>Next.js</strong> como atividade da
          disciplina. Aqui você encontra um resumo da minha trajetória
          acadêmica, experiências profissionais e alguns projetos que venho
          construindo na área de tecnologia.
        </p>
        <br />
        <a href="/projetos" className="btn">
          Ver meus projetos
        </a>
      </Card>
    </Section>
  );
}
