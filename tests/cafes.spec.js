// tests/cafes.spec.js
const request = require("supertest");
const app = require("../index"); // ← ajusta esta ruta si tu entrypoint tiene otro nombre

describe("Prueba - Cafetería Nanacao", () => {
  // 1) GET /cafes → 200 y Array con al menos 1 objeto
  it("GET /cafes responde 200 y un array con al menos un objeto", async () => {
    const { statusCode, body } = await request(app).get("/cafes").send();

    expect(statusCode).toBe(200);
    expect(body).toBeInstanceOf(Array);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toBeInstanceOf(Object);
  });

  // 2) DELETE /cafes/:id → 404 si el id no existe
  // Si tu API exige Authorization para borrar, dejamos un .set() genérico.
  // Si NO la exige, puedes borrar la línea .set("Authorization", "token").
  it("DELETE /cafes/:id responde 404 si el café no existe", async () => {
    const idInexistente = 999999;
    const { statusCode } = await request(app)
      .delete(`/cafes/${idInexistente}`)
      .set("Authorization", "token")
      .send();

    expect(statusCode).toBe(404);
  });

  // 3) POST /cafes → 201 al agregar
  it("POST /cafes agrega un nuevo café y responde 201", async () => {
    const nuevoCafe = {
      id: Math.floor(Math.random() * 1_000_000),
      nombre: "Café Nanacao Test",
    };

    const { statusCode, body } = await request(app).post("/cafes").send(nuevoCafe);

    expect(statusCode).toBe(201);

    // Algunas implementaciones devuelven la lista completa, otras el objeto creado.
    if (Array.isArray(body)) {
      // La lista debe contener un objeto que coincida al menos en id y nombre
      expect(body).toEqual(
        expect.arrayContaining([expect.objectContaining(nuevoCafe)])
      );
    } else {
      // Si devuelve el creado, debe coincidir al menos en id y nombre
      expect(body).toMatchObject(nuevoCafe);
    }
  });

  // 4) PUT /cafes/:id → 400 si el id de params != id del payload
  it("PUT /cafes/:id responde 400 si el id de params y payload son distintos", async () => {
    const payload = { id: 5, nombre: "Café Editado" };

    const { statusCode } = await request(app).put("/cafes/999").send(payload);

    expect(statusCode).toBe(400);
  });
});
