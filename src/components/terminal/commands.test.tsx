import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { complete, execute, type ShellContext } from "./commands";
import { buildFs } from "./fs";

const makeCtx = (overrides: Partial<ShellContext> = {}): ShellContext => ({
  fs: buildFs(),
  cwd: [],
  history: [],
  clear: vi.fn(),
  run: vi.fn(),
  exit: vi.fn(),
  onContact: vi.fn(),
  setTheme: vi.fn(),
  ...overrides,
});

const renderOutput = (line: string, ctx = makeCtx()) =>
  render(<div>{execute(line, ctx)}</div>);

describe("terminal commands", () => {
  it("cats a file", () => {
    renderOutput("cat about.md");
    expect(screen.getByText("Davide Fedele")).toBeInTheDocument();
  });

  it("reports unknown commands", () => {
    renderOutput("definitely-not-a-command");
    expect(screen.getByText(/command not found: definitely-not-a-command/)).toBeInTheDocument();
  });

  it("changes directory with cd and chains with &&", () => {
    const ctx = makeCtx();
    execute("cd projects && cd ..", ctx);
    expect(ctx.cwd).toEqual([]);
    execute("cd experience", ctx);
    expect(ctx.cwd).toEqual(["experience"]);
  });

  it("opens the contact form", () => {
    const ctx = makeCtx();
    execute("contact", ctx);
    expect(ctx.onContact).toHaveBeenCalledOnce();
  });
});

describe("tab completion", () => {
  const ctx = makeCtx();

  it("completes a unique command name", () => {
    expect(complete("neof", ctx).value).toBe("neofetch ");
  });

  it("completes directories with a trailing slash", () => {
    expect(complete("cd exp", ctx).value).toBe("cd experience/");
  });

  it("lists options when ambiguous", () => {
    const { options } = complete("cat ", ctx);
    expect(options).toEqual(
      expect.arrayContaining(["about.md", "how-i-work.md"]),
    );
  });
});
