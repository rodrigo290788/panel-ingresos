import { useState } from "react";
import { Col, Form } from "react-bootstrap";
import DashboardLayout from "../components/layout/DashboardLayout";
import IngresosPie from "../components/charts/IngresoPie";
import IngresosBar from "../components/charts/IngresoBar";

const DashboardIngresos = () => {

    const getMesActual = () => {
  const hoy = new Date();
  const year = hoy.getFullYear();
  const month = String(hoy.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};
  const [mesSeleccionado, setMesSeleccionado] = useState(getMesActual());
  

  return (
    <>
      {/* Header */}
      <div className=" p-4 d-flex justify-content-center align-items-center bg-primary">
        <h1 className="fs-4 fw-semibold mb-0 me-4 text-white">Panél de Ingresos</h1>

        {/* Selector de mes */}
        <Form.Select
          size="sm"
          style={{ maxWidth: 180 }}
          value={mesSeleccionado}
          onChange={(e) => setMesSeleccionado(e.target.value)}
        >
          <option value="2025-01">Enero 2025</option>
          <option value="2025-02">Febrero 2025</option>
          <option value="2025-03">Marzo 2025</option>
        </Form.Select>
      </div>

      <DashboardLayout>
        <Col xs={12}>
          <IngresosPie mes={mesSeleccionado} />
        </Col>

        <Col xs={12}>
          <IngresosBar mes={mesSeleccionado} />
        </Col>
      </DashboardLayout>
    </>
  );
};

export default DashboardIngresos;
