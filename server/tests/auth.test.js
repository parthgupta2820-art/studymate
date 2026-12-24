import request from "supertest";
import app from "../src/app.js";
import { prisma } from "../src/config/db.js";

const user = { name: "Test", email: "t@example.com", password: "password123" };
const signup = (data) => request(app).post("/api/auth/signup").send(data);

beforeAll(() => prisma.user.deleteMany());
afterAll(() => prisma.$disconnect());

test("signup, duplicate and short password", async () => {
  const res = await signup(user);
  expect(res.status).toBe(201);
  expect(res.body.user.passwordHash).toBeUndefined();
  expect((await signup(user)).status).toBe(409);
  expect((await signup({ ...user, password: "123" })).status).toBe(400);
});

test("login, me and profile update", async () => {
  const login = (password) =>
    request(app).post("/api/auth/login").send({ email: user.email, password });

  expect((await login("wrongpass")).status).toBe(401);
  const { body } = await login(user.password);
  const auth = `Bearer ${body.token}`;

  expect((await request(app).get("/api/auth/me")).status).toBe(401);
  expect((await request(app).get("/api/auth/me").set("Authorization", auth)).status).toBe(200);

  const res = await request(app)
    .patch("/api/users/me")
    .set("Authorization", auth)
    .send({ name: "New Name", role: "ADMIN" });
  expect(res.body.name).toBe("New Name");
  expect(res.body.role).toBe("STUDENT");
});