import request from "supertest";
import app from "../src/app.js";
import { prisma } from "../src/config/db.js";

const clear = async () => {
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();
};
beforeAll(clear);
afterAll(async () => { await clear(); await prisma.$disconnect(); });

test("only an admin can create a course", async () => {
  const user = { name: "A", email: "a@example.com", password: "password123" };
  const create = (token) =>
    request(app).post("/api/admin/courses")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "DBMS", description: "Databases" });

  const student = await request(app).post("/api/auth/signup").send(user);
  expect((await create(student.body.token)).status).toBe(403);

  await prisma.user.update({ where: { email: user.email }, data: { role: "ADMIN" } });
  const admin = await request(app).post("/api/auth/login").send(user);
  const res = await create(admin.body.token);
  expect(res.status).toBe(201);
  expect(res.body.status).toBe("PUBLISHED");
});

test("admin adds a chapter, bad input is rejected", async () => {
  const { body } = await request(app).post("/api/auth/login")
    .send({ email: "a@example.com", password: "password123" });
  const auth = `Bearer ${body.token}`;
  const course = await prisma.course.findFirst();
  const add = (data) =>
    request(app).post(`/api/admin/courses/${course.id}/chapters`)
      .set("Authorization", auth).send(data);

  expect((await add({ title: "Intro", position: 1 })).status).toBe(201);
  expect((await add({ title: "", position: 1 })).status).toBe(400);
});

test("students do not see draft courses", async () => {
  const { body } = await request(app).post("/api/auth/login")
    .send({ email: "a@example.com", password: "password123" });
  const auth = `Bearer ${body.token}`;
  const draft = await prisma.course.create({
    data: { title: "Hidden", description: "Draft", createdById: body.user.id },
  });

  const list = await request(app).get("/api/courses").set("Authorization", auth);
  expect(list.body.map((c) => c.title)).toEqual(["DBMS"]);

  const one = await request(app).get(`/api/courses/${draft.id}`).set("Authorization", auth);
  expect(one.status).toBe(404);
});

test("a student can enrol only once", async () => {
  const { body } = await request(app).post("/api/auth/signup")
    .send({ name: "S", email: "s@example.com", password: "password123" });
  const auth = `Bearer ${body.token}`;
  const course = await prisma.course.findFirst({ where: { status: "PUBLISHED" } });
  const join = () => request(app).post(`/api/courses/${course.id}/enroll`).set("Authorization", auth);

  expect((await join()).status).toBe(201);
  expect((await join()).status).toBe(409);

  const list = await request(app).get("/api/courses").set("Authorization", auth);
  expect(list.body[0].enrolled).toBe(true);
});

test("an enrolled student completes a chapter only once", async () => {
  const { body } = await request(app).post("/api/auth/login")
    .send({ email: "s@example.com", password: "password123" });
  const chapter = await prisma.chapter.findFirst();
  const complete = () => request(app).post(`/api/chapters/${chapter.id}/complete`)
    .set("Authorization", `Bearer ${body.token}`);

  expect((await complete()).status).toBe(201);
  expect((await complete()).status).toBe(409);
});

test("a completed chapter is rewarded once", async () => {
  const { body } = await request(app).post("/api/auth/login")
    .send({ email: "s@example.com", password: "password123" });
  const res = await request(app).get("/api/users/me/points")
    .set("Authorization", `Bearer ${body.token}`);
  expect(res.body.total).toBe(20);
});