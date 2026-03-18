import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";
import { vi } from "vitest";

let tasks: any[] = []

beforeEach(() => {
  tasks = []

  window.fetch = vi.fn((_url, options) => {

    // GET
    if (!options || options.method === "GET") {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(tasks),
      } as Response)
    }

    // POST
    if (options.method === "POST") {
      const body = JSON.parse(options.body as string)

      const newTask = {
        id: "1",
        title: body.title,
        description: body.description || "",
        completed: false,
      }

      tasks.push(newTask)

      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(newTask), 
      } as Response)
    }

    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve({}),
    } as Response)
  }) as any
})

describe("Task App", () => {

  // RENDER TEST
  it("should render input and button", () => {
    render(<App />);

    expect(
      screen.getByPlaceholderText(/what needs to be done/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /add task/i })
    ).toBeInTheDocument();
  });

  // INPUT TEST
  it("should update input value", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(
      /what needs to be done/i
    ) as HTMLInputElement;

    fireEvent.change(input, { target: { value: "New Task" } });

    expect(input.value).toBe("New Task");
  });

  // ADD TASK TEST
  it("should add task to list", async () => {
    render(<App />)
  
    const input = await screen.findByPlaceholderText(/what needs to be done/i)
    const button = screen.getByRole("button", { name: /add task/i })
  
    fireEvent.change(input, { target: { value: "Test Task" } })
    fireEvent.click(button)
  
    // const items = await screen.findAllByRole("listitem")
    const items = await screen.findAllByText("Test Task")
    expect(items.length).toBeGreaterThanOrEqual(1)  })

  // EMPTY INPUT TEST
  it("should not add empty task", () => {
    render(<App />);

    const button = screen.getByRole("button", { name: /add task/i });

    fireEvent.click(button);

    const items = screen.queryAllByRole("listitem");

    expect(items.length).toBe(0);
  });

});