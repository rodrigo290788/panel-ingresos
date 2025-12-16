// ===============================
// src/components/charts/IngresosBar.jsx
// ===============================
import { useState } from "react";
import { Card, ButtonGroup, Button } from "react-bootstrap";
import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
} from "recharts";
import { ingresosHoy, ingresosSemana, ingresosMes } from "../../data/ingresoMock";


const IngresosBar = () => {
const [periodo, setPeriodo] = useState("mes");


const dataMap = {
hoy: ingresosHoy,
semana: ingresosSemana,
mes: ingresosMes,
};


return (
<Card className="shadow-sm h-100">
<Card.Body>
<div className="d-flex justify-content-between align-items-center mb-3">
<Card.Title className="fs-6 text-muted mb-0">
Ingresos por día
</Card.Title>
<ButtonGroup size="sm">
<Button
variant={periodo === "hoy" ? "primary" : "outline-primary"}
onClick={() => setPeriodo("hoy")}
>
Hoy
</Button>
<Button
variant={periodo === "semana" ? "primary" : "outline-primary"}
onClick={() => setPeriodo("semana")}
>
Semana
</Button>
<Button
variant={periodo === "mes" ? "primary" : "outline-primary"}
onClick={() => setPeriodo("mes")}
>
Mes
</Button>
</ButtonGroup>
</div>


<div className="w-100" style={{ height: 320 }}>
<ResponsiveContainer>
<BarChart
data={dataMap[periodo]}
margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
>
<XAxis
dataKey="dia"
interval={periodo === "mes" ? 4 : 0}
/>
<YAxis />
<Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
<Bar dataKey="ingreso" barSize={24} radius={[6, 6, 0, 0]} />
</BarChart>
</ResponsiveContainer>
</div>
</Card.Body>
</Card>
);
};


export default IngresosBar;