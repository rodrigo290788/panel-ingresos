import { Card, Row, Col, ListGroup } from "react-bootstrap";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ingresosPorTipo } from "../../data/ingresoMock";

const COLORS = ["#0d6efd", "#198754", "#ffc107", "#6c757d"];

const total = ingresosPorTipo.reduce((acc, i) => acc + i.value, 0);

const dataOrdenada = [...ingresosPorTipo]
  .sort((a, b) => b.value - a.value)
  .map((item) => ({
    ...item,
    porcentaje: ((item.value / total) * 100).toFixed(1),
  }));

const IngresosPie = () => (
  <Card className="shadow-sm">
    <Card.Body>
      <Card.Title className="fs-6 text-muted mb-3">
        Distribución de ingresos
      </Card.Title>

      <Row className="align-items-center">
        {/* Gráfico */}
        <Col xs={12} md={7}>
          <div className="w-100" style={{ height: 320 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={dataOrdenada}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={110}
                  label={({ value }) => `$${value.toLocaleString()}`}
                >
                  {dataOrdenada.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Col>

        {/* Lista */}
        <Col xs={12} md={5} className="mt-3 mt-md-0">
          <ListGroup variant="flush">
            {dataOrdenada.map((item, i) => (
              <ListGroup.Item
                key={item.name}
                className="d-flex justify-content-between align-items-center"
              >
                <span>
                  <span
                    className="me-2"
                    style={{
                      display: "inline-block",
                      width: 10,
                      height: 10,
                      backgroundColor: COLORS[i % COLORS.length],
                      borderRadius: "50%",
                    }}
                  />
                  {item.name}
                </span>

                <span className="fw-semibold">
                  {item.porcentaje}% 
                </span>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Card.Body>
  </Card>
);

export default IngresosPie;
