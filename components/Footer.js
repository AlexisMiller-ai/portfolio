export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} Alexis Gonçalves. Desenvolvido com React
          e Next.js.
        </p>
      </div>
    </footer>
  );
}
