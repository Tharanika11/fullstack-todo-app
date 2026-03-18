"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeTask = exports.getTasks = exports.createTask = void 0;
const prisma_1 = require("../prisma");
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }
        const task = await prisma_1.prisma.task.create({
            data: {
                title,
                description
            }
        });
        res.status(201).json(task);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to create task" });
    }
};
exports.createTask = createTask;
const getTasks = async (req, res) => {
    try {
        const tasks = await prisma_1.prisma.task.findMany({
            where: { completed: false },
            orderBy: { createdAt: "desc" },
            take: 5
        });
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
};
exports.getTasks = getTasks;
const completeTask = async (req, res) => {
    try {
        const id = req.params.id;
        const task = await prisma_1.prisma.task.update({
            where: { id },
            data: { completed: true }
        });
        res.json(task);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to complete task" });
    }
};
exports.completeTask = completeTask;
