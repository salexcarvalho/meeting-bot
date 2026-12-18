import { describe, expect, it } from "vitest";
import { participantNames } from "../src/meetings/participants";

const attendees = [
  { name: "Márcio Antonio Lima", email: "Marcio@Empresa.com" },
  { name: "Ana Souza", email: "ana@empresa.com" },
  { name: "", email: "bia@empresa.com" },
];

describe("participantNames", () => {
  it("o convite com o e-mail do dono vira o nome dele e não duplica o microfone", () => {
    const names = participantNames(["Márcio", "Speaker 1"], attendees, { name: "Márcio", email: "marcio@empresa.com" });
    expect(names).toEqual(["Márcio", "Speaker 1", "Ana Souza", "bia@empresa.com"]);
  });

  it("dono que não falou continua na lista, com o nome dele", () => {
    const names = participantNames(["Speaker 1"], attendees, { name: "Márcio", email: "marcio@empresa.com" });
    expect(names).toContain("Márcio");
    expect(names).not.toContain("Márcio Antonio Lima");
  });

  it("sem e-mail cadastrado, mantém os nomes do convite", () => {
    expect(participantNames([], attendees, { name: "Márcio", email: null })).toEqual([
      "Márcio Antonio Lima",
      "Ana Souza",
      "bia@empresa.com",
    ]);
    expect(participantNames([], attendees, null)).toHaveLength(3);
  });
});
