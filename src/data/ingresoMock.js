// ===============================
// src/data/ingresosMock.js
// ===============================
export const ingresosPorTipo = [
{ name: "Impuestos", value: 4200000 },
{ name: "Tasas", value: 1800000 },
{ name: "Multas", value: 950000 },
{ name: "Otros", value: 620000 },
];


export const ingresosHoy = [
{ dia: "Hoy", ingreso: 320000 },
];


export const ingresosSemana = [
{ dia: "Lun", ingreso: 210000 },
{ dia: "Mar", ingreso: 180000 },
{ dia: "Mié", ingreso: 250000 },
{ dia: "Jue", ingreso: 300000 },
{ dia: "Vie", ingreso: 280000 },
{ dia: "Sáb", ingreso: 150000 },
{ dia: "Dom", ingreso: 120000 },
];


export const ingresosMes = Array.from({ length: 30 }, (_, i) => ({
dia: `D${i + 1}`,
ingreso: Math.floor(Math.random() * 300000) + 100000,
}));