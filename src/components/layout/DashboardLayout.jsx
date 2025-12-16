// ===============================
// src/components/layout/DashboardLayout.jsx
// ===============================
import { Container, Row } from "react-bootstrap";

const DashboardLayout = ({ children }) => (
  <Container className="py-4">
    <Row className="g-4">{children}</Row>
  </Container>
);

export default DashboardLayout;
