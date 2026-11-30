import { Navbar as BSNavbar, Container, Nav } from 'react-bootstrap';

export default function Navbar() {
  return (
    <BSNavbar expand="md" className="fifa-navbar" sticky="top" variant="dark">
      <Container>
        <BSNavbar.Brand href="#top">⚽ FIFA Simulator</BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="main-nav" />
        <BSNavbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#players">Joueurs</Nav.Link>
            <Nav.Link href="#matches">Matchs</Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}