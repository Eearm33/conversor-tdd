const request = require("supertest");
const app = require("./app");

describe("Decimal to Binary API", () => {
  it("deve retornar um número binário se o número informado for um decimal válido", async () => {
    const response = await request(app).get("/to-binary/10");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ decimal: 10, binary: "1010" });
  });

  it("deve retornar erro 400 caso for informado um número decimal inválido", async () => {
    const response = await request(app).get("/to-binary/invalid");
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "Número decimal inválido" });
  });
});
describe("Casos de borda", () => {
  it("deve converter 0 corretamente", async () => {
    const response = await request(app).get("/to-binary/0");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ decimal: 0, binary: "0" });
  });

  it("deve rejeitar número negativo", async () => {
    const response = await request(app).get("/to-binary/-5");
    expect(response.status).toBe(400);
  });

  it("deve rejeitar número fracionado", async () => {
    const response = await request(app).get("/to-binary/3.5");
    expect(response.status).toBe(400);
  });

  it("deve rejeitar espaço em branco", async () => {
    const response = await request(app).get("/to-binary/%20");
    expect(response.status).toBe(400);
  });
});