// import request from "supertest";
// import app from "../src/app";
// import { prisma } from "../src/prisma";
// describe("Task API", () => {

//   it("should create a task", async () => {
//     (prisma.task.create as jest.Mock).mockResolvedValue({
//       id: "1",
//       title: "Test Task",
//       description: "Test Desc",
//       completed: false,
//       createdAt: new Date(),
//     });

//     const res = await request(app).post("/tasks").send({
//       title: "Test Task",
//       description: "Test Desc",
//     });

//     expect(res.statusCode).toBe(201);
//     expect(res.body.title).toBe("Test Task");
//   });

//   it("should get all tasks", async () => {
//     (prisma.task.findMany as jest.Mock).mockResolvedValue([]);

//     const res = await request(app).get("/tasks");

//     expect(res.statusCode).toBe(200);
//     expect(Array.isArray(res.body)).toBe(true);
//   });

// });

import request from "supertest";
import app from "../src/app";
import { prisma } from "../src/prisma";

// ✅ Mock Prisma
jest.mock("../src/prisma", () => ({
  prisma: {
    task: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
  },
}));

describe("Task API", () => {

  // ==============================
  // CREATE TASK
  // ==============================

  it("should create a task", async () => {
    (prisma.task.create as jest.Mock).mockResolvedValue({
      id: "1",
      title: "Test Task",
      description: "Test Desc",
      completed: false,
      createdAt: new Date(),
    });

    const res = await request(app).post("/tasks").send({
      title: "Test Task",
      description: "Test Desc",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Task");
  });

  it("should fail if title is missing", async () => {
    const res = await request(app).post("/tasks").send({
      description: "No title",
    });

    expect(res.statusCode).toBe(400);
  });

  it("should handle database error on create", async () => {
    (prisma.task.create as jest.Mock).mockRejectedValue(new Error("DB error"));

    const res = await request(app).post("/tasks").send({
      title: "Fail Task",
    });

    expect(res.statusCode).toBe(500);
  });

  // ==============================
  // GET TASKS
  // ==============================

  it("should get all tasks", async () => {
    (prisma.task.findMany as jest.Mock).mockResolvedValue([
      {
        id: "1",
        title: "Task 1",
        completed: false,
        createdAt: new Date(),
      },
    ]);

    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should return empty array if no tasks", async () => {
    (prisma.task.findMany as jest.Mock).mockResolvedValue([]);

    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("should handle database error on fetch", async () => {
    (prisma.task.findMany as jest.Mock).mockRejectedValue(new Error("DB error"));

    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(500);
  });

  // ==============================
  // COMPLETE TASK
  // ==============================

  it("should complete a task", async () => {
    (prisma.task.update as jest.Mock).mockResolvedValue({
      id: "1",
      title: "Task",
      completed: true,
    });

    const res = await request(app).patch("/tasks/1/complete");

    expect(res.statusCode).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it("should handle error if task not found", async () => {
    (prisma.task.update as jest.Mock).mockRejectedValue(new Error("Not found"));

    const res = await request(app).patch("/tasks/999/complete");

    expect(res.statusCode).toBe(500);
  });

});