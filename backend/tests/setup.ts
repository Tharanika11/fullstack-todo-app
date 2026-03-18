jest.mock("../src/prisma", () => ({
    prisma: {
      task: {
        create: jest.fn(),
        findMany: jest.fn(),
      },
    },
  }));