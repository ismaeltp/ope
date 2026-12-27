import type { Question } from "./questions";
import { blocks } from "./guides";
const sources = blocks.flatMap((b) => b.entries);
type Metric = [string, string, number];
type Ref = NonNullable<Question["reference"]>;
const hemo = {
  title: "Hemodynamic management of cardiogenic shock",
  source: "Medicina intensiva",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11148863/",
};
const vent = {
  title: "Ventilator Management 101",
  source: "Ventilación",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8993478/",
};
const stats = {
  title: "EBM tools",
  source: "Oxford CEBM",
  url: "https://www.cebm.ox.ac.uk/resources/ebm-tools",
};
function format(n: number) {
  return n.toLocaleString("es-ES", {
    maximumFractionDigits: 2,
    useGrouping: false,
  });
}
function series(
  topic: string,
  ref: Ref,
  values: number[][],
  describe: (row: number[]) => [string, Metric[]],
): Question[] {
  return values.flatMap((row) => {
    const [stem, metrics] = describe(row);
    return metrics.map(([label, formula, value]) => {
      const integer = label.includes("entero superior");
      const step = integer
        ? 1
        : Math.pow(10, Math.floor(Math.log10(Math.abs(value)))) / 5;
      const answer = format(value);
      // Variar la posición relativa de la solución también al ordenar las cifras.
      const offsetSets = [
        [-3, -1, 2],
        [-1, 1, 3],
        [-4, -2, -1],
        [1, 2, 4],
      ];
      const valid = offsetSets.filter((set) =>
        set.every(
          (x) =>
            value + x * step > 0 &&
            (!label.includes("%") || value + x * step <= 100),
        ),
      );
      const seed = Array.from(label + stem).reduce(
        (n, c) => (n * 31 + c.charCodeAt(0)) >>> 0,
        0,
      );
      const offsets = valid[seed % valid.length];
      const options = [answer, ...offsets.map((x) => format(value + x * step))];
      return {
        topic,
        reference: ref,
        prompt:
          stem +
          " ¿Cuál es " +
          label +
          "? Redondea a dos decimales si es necesario.",
        answer,
        options,
        explanation: formula + ". Resultado: " + answer + ".",
      };
    });
  });
}
export const calculations = [
  series(
    "Hemodinámica",
    hemo,
    [
      [90, 50, 8, 105, 50, 1.8],
      [120, 60, 10, 80, 75, 2],
      [84, 42, 6, 120, 40, 1.6],
      [105, 60, 15, 100, 35, 1.75],
    ],
    ([s, d, p, h, v, b]) => {
      const m = (s + 2 * d) / 3,
        g = (h * v) / 1000;
      return [
        `PA ${s}/${d} y PVC ${p} mmHg, FC ${h} lpm, volumen sistólico ${v} ml y superficie corporal ${b} m². Usa la aproximación diastólica más un tercio de la presión de pulso para la PAM.`,
        [
          ["la presión de pulso en mmHg", `PAS − PAD = ${s} − ${d}`, s - d],
          [
            "la PAM estimada en mmHg",
            `(PAS + 2 × PAD) / 3 = (${s} + 2 × ${d}) / 3`,
            m,
          ],
          [
            "el gasto cardíaco en l/min",
            `FC × volumen sistólico / 1000 = ${h} × ${v} / 1000`,
            g,
          ],
          [
            "el índice cardíaco en l/min/m²",
            `Gasto / superficie = ${g} / ${b}`,
            g / b,
          ],
          [
            "la resistencia vascular sistémica en dyn·s·cm⁻⁵",
            `80 × (PAM − PVC) / gasto = 80 × (${m} − ${p}) / ${g}`,
            (80 * (m - p)) / g,
          ],
        ],
      ];
    },
  ),
  series(
    "Transporte de oxígeno",
    hemo,
    [
      [10, 95, 80, 5, 9],
      [12, 90, 60, 4, 10],
      [8, 98, 110, 6, 7],
      [14, 96, 90, 3, 11],
    ],
    ([hb, s, p, g, v]) => {
      const bound = (1.34 * hb * s) / 100,
        a = bound + 0.003 * p;
      return [
        `Hb ${hb} g/dl, SaO₂ ${s} %, PaO₂ ${p} mmHg, gasto ${g} l/min y contenido venoso mixto ${v} ml/dl. Usa 1,34 ml/g y 0,003 ml/dl/mmHg sin redondeos intermedios.`,
        [
          [
            "el oxígeno arterial ligado a Hb en ml/dl",
            `1,34 × ${hb} × ${s}/100`,
            bound,
          ],
          [
            "el contenido arterial total de O₂ en ml/dl",
            `1,34 × ${hb} × ${s}/100 + 0,003 × ${p}`,
            a,
          ],
          [
            "el aporte sistémico de O₂ en ml/min",
            `CaO₂ × gasto × 10 (dl/l), con CaO₂ = 1,34 × ${hb} × ${s}/100 + 0,003 × ${p}`,
            a * g * 10,
          ],
          [
            "el consumo de O₂ por Fick en ml/min",
            `(CaO₂ − CvO₂) × gasto × 10 = (1,34 × ${hb} × ${s}/100 + 0,003 × ${p} − ${v}) × ${g} × 10`,
            (a - v) * g * 10,
          ],
          [
            "la extracción de O₂ en %",
            `100 × (CaO₂ − ${v}) / CaO₂, con CaO₂ = 1,34 × ${hb} × ${s}/100 + 0,003 × ${p}`,
            (100 * (a - v)) / a,
          ],
        ],
      ];
    },
  ),
  series(
    "Mecánica ventilatoria",
    vent,
    [
      [420, 34, 26, 12, 8, 60],
      [360, 32, 28, 14, 12, 48],
      [480, 42, 24, 10, 5, 72],
      [400, 30, 22, 9, 6, 40],
    ],
    ([vt, peak, plat, peep, set, flow]) => [
      `Paciente pasivo, flujo inspiratorio cuadrado de ${flow} l/min, VT ${vt} ml. Presiones en cmH₂O de pico ${peak}, meseta ${plat}, PEEP total ${peep} y programada ${set}.`,
      [
        [
          "la presión de distensión en cmH₂O",
          `Meseta − PEEP total = ${plat} − ${peep}`,
          plat - peep,
        ],
        [
          "la distensibilidad estática en ml/cmH₂O",
          `VT / (meseta − PEEP total) = ${vt} / (${plat} − ${peep})`,
          vt / (plat - peep),
        ],
        [
          "la PEEP intrínseca en cmH₂O",
          `Total − programada = ${peep} − ${set}`,
          peep - set,
        ],
        [
          "la resistencia inspiratoria en cmH₂O·s/l",
          `(Pico − meseta) / flujo en l/s = (${peak} − ${plat}) / (${flow}/60)`,
          ((peak - plat) * 60) / flow,
        ],
        [
          "la presión resistiva en cmH₂O",
          `Pico − meseta = ${peak} − ${plat}`,
          peak - plat,
        ],
      ],
    ],
  ),
  series(
    "Ventilación y oxigenación",
    vent,
    [
      [60, 360, 24, 120, 72, 0.6],
      [70, 490, 18, 150, 90, 0.5],
      [80, 480, 20, 180, 80, 0.8],
      [50, 320, 25, 100, 65, 0.4],
    ],
    ([w, v, r, d, p, f]) => [
      `Peso predicho ${w} kg, VT ${v} ml, frecuencia ${r}/min, espacio muerto por ciclo ${d} ml, PaO₂ ${p} mmHg con FiO₂ ${format(f)}.`,
      [
        ["el VT por kg de peso predicho en ml/kg", `${v} / ${w}`, v / w],
        [
          "la ventilación minuto en l/min",
          `VT × frecuencia / 1000 = ${v} × ${r} / 1000`,
          (v * r) / 1000,
        ],
        [
          "la ventilación alveolar en l/min",
          `(VT − espacio muerto) × frecuencia / 1000 = (${v} − ${d}) × ${r} / 1000`,
          ((v - d) * r) / 1000,
        ],
        [
          "la fracción de espacio muerto en %",
          `100 × VD / VT = 100 × ${d} / ${v}`,
          (100 * d) / v,
        ],
        [
          "el cociente PaO₂/FiO₂ en mmHg",
          `${p} / ${format(f)} con FiO₂ como fracción`,
          p / f,
        ],
      ],
    ],
  ),
  series(
    "Neurocríticos",
    sources.find(
      (entry) => entry.title === "Traumatismo craneoencefálico grave (TCE)",
    )!,
    [
      [132, 72, 24, 70, 95],
      [111, 60, 26, 65, 88],
      [150, 75, 30, 80, 110],
      [120, 66, 20, 72, 93],
    ],
    ([s, d, i, target, previous]) => {
      const m = (s + 2 * d) / 3;
      return [
        `TCE con PA medida a nivel del trago de ${s}/${d} mmHg, PIC ${i} mmHg y PPC anterior ${previous} mmHg. Para este cálculo se plantea PPC de ${target} mmHg. Estima PAM con (PAS + 2 PAD)/3 y considera PVC inferior a PIC. Todas las respuestas en mmHg.`,
        [
          ["la PPC actual", `PAM − PIC = ${m} − ${i}`, m - i],
          [
            "la PAM necesaria para el objetivo si se mantiene la PIC",
            `PPC objetivo + PIC = ${target} + ${i}`,
            target + i,
          ],
          [
            "la PIC máxima compatible con el objetivo manteniendo la PAM",
            `PAM − PPC objetivo = ${m} − ${target}`,
            m - target,
          ],
          [
            "la caída de PPC respecto al registro anterior",
            `PPC previa − (PAM − PIC) = ${previous} − (${m} − ${i})`,
            previous - m + i,
          ],
          [
            "la PPC si la PAM sube 5 y la PIC baja 3",
            `(${m} + 5) − (${i} − 3)`,
            m - i + 8,
          ],
        ],
      ];
    },
  ),
  series(
    "Equilibrio ácido-base",
    {
      source: "MSD",
      title: "Regulación ácido-base",
      url: "https://www.msdmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation",
    },
    [
      [140, 100, 12, 2, 35],
      [135, 98, 10, 3, 32],
      [144, 110, 14, 2.4, 39],
      [138, 104, 16, 2.8, 40],
    ],
    ([na, cl, b, alb, co]) => {
      const ag = na - cl - b,
        w = 1.5 * b + 8;
      return [
        `Acidosis metabólica con Na ${na}, Cl ${cl}, HCO₃ ${b} mmol/l, albúmina ${format(alb)} g/dl y PaCO₂ ${co} mmHg. Omite K y usa corrección de 2,5 por g/dl de albúmina bajo 4.`,
        [
          [
            "el anión gap sin corregir en mmol/l",
            `Na − Cl − HCO₃ = ${na} − ${cl} − ${b}`,
            ag,
          ],
          [
            "el anión gap corregido en mmol/l",
            `AG + 2,5 × (4 − albúmina) = ${ag} + 2,5 × (4 − ${format(alb)})`,
            ag + 2.5 * (4 - alb),
          ],
          [
            "la PaCO₂ central esperada por Winter en mmHg",
            `1,5 × bicarbonato + 8 = 1,5 × ${b} + 8`,
            w,
          ],
          [
            "el exceso de PaCO₂ respecto al límite superior de Winter (±2) en mmHg",
            `PaCO₂ medida − (1,5 × bicarbonato + 10) = ${co} − ${w + 2}. Sugiere acidosis respiratoria asociada`,
            co - w - 2,
          ],
          [
            "el cociente delta usando AG normal 12 sin corregir y bicarbonato normal 24",
            `(AG − 12)/(24 − bicarbonato) = (${ag} − 12)/(24 − ${b})`,
            (ag - 12) / (24 - b),
          ],
        ],
      ];
    },
  ),
  series(
    "Función renal",
    sources.find(
      (entry) =>
        entry.title ===
        "Lesión renal aguda (LRA), AKI/AKD y terapia renal sustitutiva",
    )!,
    [
      [75, 12, 360, 1, 2.5, 50, 3600, 2400],
      [80, 24, 480, 0.8, 2, 60, 4200, 1900],
      [60, 8, 180, 1.2, 3, 40, 2500, 1700],
      [90, 6, 150, 1, 1.8, 72, 2100, 900],
    ],
    ([kg, h, u, base, cr, ur, input, extra]) => [
      `Peso ${kg} kg, diuresis ${u} ml en ${h} h, entradas ${input} ml y pérdidas adicionales a la orina ${extra} ml en ese intervalo. Creatinina basal ${format(base)}, plasmática actual estable ${format(cr)} y urinaria ${ur} mg/dl.`,
      [
        ["la diuresis en ml/kg/h", `${u} / (${kg} × ${h})`, u / kg / h],
        [
          "el cociente entre creatinina actual y basal",
          `${format(cr)} / ${format(base)}`,
          cr / base,
        ],
        [
          "el balance registrado en ml",
          `Entradas − orina − otras pérdidas = ${input} − ${u} − ${extra}`,
          input - u - extra,
        ],
        [
          "el aclaramiento de creatinina medido en ml/min sin normalizar",
          `UCr × flujo urinario / PCr = ${ur} × ${u} / (${h} × 60 × ${format(cr)})`,
          (ur * u) / h / 60 / cr,
        ],
        [
          "el porcentaje del peso equivalente al balance positivo suponiendo 1 l por kg",
          `100 × balance en litros / peso = 100 × ${format((input - u - extra) / 1000)} / ${kg}`,
          (input - u - extra) / 10 / kg,
        ],
      ],
    ],
  ),
  series(
    "Nutrición y balance",
    sources.find(
      (entry) => entry.title === "Nutrición enteral y parenteral en UCI",
    )!,
    [
      [70, 60, 20, 1.5, 65, 300],
      [80, 75, 18, 1.2, 70, 200],
      [60, 50, 22, 1.4, 68, 180],
      [90, 80, 16, 1.25, 75, 400],
    ],
    ([kg, rate, h, kcal, protein, other]) => {
      const v = rate * h;
      return [
        `Paciente de ${kg} kg. Fórmula enteral de ${format(kcal)} kcal/ml y ${protein} g de proteína/l a ${rate} ml/h durante ${h} horas al día. Recibe otras ${other} kcal diarias sin proteína.`,
        [
          [
            "el volumen diario de fórmula en ml",
            `Ritmo × horas reales = ${rate} × ${h}`,
            v,
          ],
          [
            "el aporte calórico exclusivamente enteral en kcal/día",
            `Volumen × densidad = ${v} × ${format(kcal)}`,
            v * kcal,
          ],
          [
            "la energía total en kcal/kg/día",
            `(${v} × ${format(kcal)} + ${other}) / ${kg}`,
            (v * kcal + other) / kg,
          ],
          [
            "el aporte proteico en g/kg/día",
            `${v}/1000 × ${protein} / ${kg}`,
            (v * protein) / 1000 / kg,
          ],
          [
            "la energía enteral que se pierde si se interrumpe dos horas adicionales en kcal",
            `Dos horas × ritmo × densidad = 2 × ${rate} × ${format(kcal)}`,
            2 * rate * kcal,
          ],
        ],
      ];
    },
  ),
  series(
    "Exactitud diagnóstica",
    stats,
    [
      [72, 18, 24, 96],
      [45, 15, 20, 120],
      [120, 30, 40, 160],
      [32, 8, 28, 132],
    ],
    ([a, b, c, d]) => [
      `Prueba en pacientes consecutivos con referencia independiente. De ${a + b} enfermos, ${a} dan positivo. De ${c + d} sin enfermedad, ${c} dan positivo. No faltan resultados.`,
      [
        [
          "la sensibilidad en %",
          `100 × VP / enfermos = 100 × ${a} / ${a + b}`,
          (100 * a) / (a + b),
        ],
        [
          "la especificidad en %",
          `100 × VN / sanos = 100 × ${d} / ${c + d}`,
          (100 * d) / (c + d),
        ],
        [
          "el valor predictivo positivo en %",
          `100 × VP / positivos = 100 × ${a} / ${a + c}`,
          (100 * a) / (a + c),
        ],
        [
          "el valor predictivo negativo en %",
          `100 × VN / negativos = 100 × ${d} / ${b + d}`,
          (100 * d) / (b + d),
        ],
        [
          "la razón de verosimilitud positiva",
          `Sensibilidad / (1 − especificidad) = (${a}/${a + b}) / (${c}/${c + d})`,
          ((a / (a + b)) * (c + d)) / c,
        ],
      ],
    ],
  ),
  series(
    "Efecto terapéutico",
    stats,
    [
      [100, 12, 20],
      [200, 30, 40],
      [250, 25, 50],
      [400, 60, 80],
    ],
    ([n, t, c]) => [
      `Ensayo con ${n} participantes por grupo sin pérdidas. Fallecen ${t} con la intervención y ${c} con el control a los 28 días.`,
      [
        [
          "el riesgo relativo de muerte de intervención frente a control",
          `(${t}/${n}) / (${c}/${n})`,
          t / c,
        ],
        [
          "la reducción absoluta de riesgo en puntos porcentuales",
          `100 × (${c} − ${t}) / ${n}`,
          (100 * (c - t)) / n,
        ],
        [
          "la reducción relativa del riesgo en %",
          `100 × (1 − ${t}/${c})`,
          100 * (1 - t / c),
        ],
        [
          "el número necesario a tratar para evitar una muerte (entero superior)",
          `Inverso de la reducción absoluta redondeado hacia arriba = techo(${n}/${c - t})`,
          Math.ceil(n / (c - t)),
        ],
        [
          "la odds ratio de mortalidad de intervención frente a control",
          `(${t}/${n - t}) / (${c}/${n - c})`,
          (t * (n - c)) / c / (n - t),
        ],
      ],
    ],
  ),
];
