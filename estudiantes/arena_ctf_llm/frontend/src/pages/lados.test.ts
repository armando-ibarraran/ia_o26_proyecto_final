import type { Evento } from "@/lib/eventos";
import { filtrarLinea, type Linea } from "./lados";

const ev = [
  { tipo: "reloj", equipo: "arbitro" },
  { tipo: "accion", equipo: "rojo" },
  { tipo: "captura", equipo: "rojo" },
  { tipo: "accion", equipo: "azul" },
] as unknown as Evento[];
const m = (i: number) => ({ i, at: i, forma: "punto" as const, tone: "msg" as const, label: String(i) });
const linea: Linea = {
  max: 4, unidad: "segundo", leyenda: [],
  carriles: [
    { label: "Árbitro", team: "arbitro", spans: [{ a: 0, b: 4, tone: "gray" }], marks: [m(0)] },
    { label: "Rojo", team: "rojo", marks: [m(1), m(2)] },
    { label: "Azul", team: "azul", marks: [m(3)] },
  ],
};
const marcas = (l: Linea) => Object.fromEntries(l.carriles.map((c) => [c.label, c.marks.map((x) => x.i)]));

describe("filtrarLinea", () => {
  it("con «todos» queda igual", () => {
    expect(filtrarLinea(linea, ev, () => true, false)).toEqual(linea);
  });

  it("un equipo oculta las marcas y los carriles vacíos de los demás; el árbitro se queda", () => {
    const l = filtrarLinea(linea, ev, (e) => e.equipo === "azul", true);
    expect(marcas(l)).toEqual({ "Árbitro": [], Azul: [3] });
    expect(l.carriles[0].spans).toEqual(linea.carriles[0].spans);
  });

  it("un tipo oculta marcas pero no carriles", () => {
    expect(marcas(filtrarLinea(linea, ev, (e) => e.tipo === "captura", false))).toEqual({ "Árbitro": [], Rojo: [2], Azul: [] });
  });
});
