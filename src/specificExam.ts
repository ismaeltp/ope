import clinical from "./specificCases.txt?raw";
import { blocks } from "./guides";
import { shuffle, type Question } from "./questions";
import { calculations } from "./specificMath";

const sources = new Map(
  blocks.flatMap((block) => block.entries).map((entry) => [entry.title, entry]),
);
const cases = clinical
  .trim()
  .split(/\r?\n\s*\r?\n/)
  .map((group) => {
    const [header, ...rows] = group.split(/\r?\n/);
    const [topic, ...questions] = header.split("|");
    const patients = rows.map((row) => row.split("|"));
    return patients.flatMap(([source, stem, ...data]) =>
      questions.map((ask, index): Question => {
        const reference = sources.get(source);
        return {
          topic,
          prompt: stem + " ¿" + ask + "?",
          answer: data[index],
          options: patients.map((row) => row[index + 2]),
          explanation: data[0] + ". " + data[5],
          reference,
        };
      }),
    );
  });
// Una pregunta por bloque. Rotar pacientes antes de volver a un caso con otro objetivo.
export const specificBank = [...cases, ...calculations];
export function specificExam(index: number | null): Question[] {
  return shuffle(
    specificBank.map((group, i) => {
      const slot = index ?? Math.floor(Math.random() * 20);
      const patient = (slot + i) % 4;
      // Cinco vueltas de cuatro simulacros. Alternar objetivos contiguos
      // mantiene variedad y da más peso al reconocimiento al principio.
      const round = Math.floor(slot / 4);
      const order = [
        [0, 1, 2, 3, 4],
        [0, 2, 1, 4, 3],
        [1, 0, 3, 2, 4],
        [2, 0, 1, 3, 4],
        [0, 1, 3, 4, 2],
      ];
      const objective = order[(i + patient) % order.length][round];
      const q = group[patient * 5 + objective];
      return { ...q, options: shuffle(q.options) };
    }),
  );
}
