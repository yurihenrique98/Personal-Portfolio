import Container from "./Container";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "60px 0",
        borderTop: "1px solid #334155",
        marginTop: "80px",
      }}
    >
      <Container>
        <p>
          © {new Date().getFullYear()} Yuri Henrique Gomes de Oliveira
        </p>
      </Container>
    </footer>
  );
}