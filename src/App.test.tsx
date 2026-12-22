import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("카운터 버튼을 누르면 숫자가 1 오른다", async () => {
    render(<App />);
    const button = screen.getByRole("button", { name: /count is/i });

    expect(button.textContent).toBe("Count is 0");
    await userEvent.click(button);
    expect(button.textContent).toBe("Count is 1");
  });
});
