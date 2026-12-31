import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "./App";

// jsdom does not implement the native dialog methods.
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  vi.stubGlobal("scrollTo", vi.fn());
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(Response.json({ main: { temp: 294.15 } })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("switches the résumé and document language and restores the selection", async () => {
  const user = userEvent.setup();
  const view = render(<App />);
  expect(screen.getByRole("link", { name: /Currículum/ })).toHaveAttribute(
    "href",
    "/CV-SANTIAGOARTECHE.pdf",
  );
  await user.click(screen.getByRole("button", { name: "Cambiar a inglés" }));
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByRole("link", { name: /Résumé/ })).toHaveAttribute(
    "href",
    "/CV-SANTIAGOARTECHE-EN.pdf",
  );
  view.unmount();
  render(<App />);
  expect(
    screen.getByRole("button", { name: "Switch to Spanish" }),
  ).toBeVisible();
});

it("preserves the selected theme across remounts", async () => {
  const user = userEvent.setup();
  const view = render(<App />);
  await user.click(
    screen.getByRole("button", { name: "Modo oscuro", pressed: true }),
  );
  view.unmount();
  render(<App />);
  expect(
    screen.getByRole("button", { name: "Modo oscuro", pressed: false }),
  ).toBeVisible();
});

it("opens the gallery, exposes the project and source links and returns home", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("link", { name: "Proyectos" }));
  expect(window.location.pathname).toBe("/projects");
  const card = screen.getByRole("heading", { name: "Ober" }).closest("article");
  if (!card) throw new Error("Missing project card");
  expect(within(card).getByRole("link", { name: "Ober" })).toHaveAttribute(
    "href",
    "https://ober-front.vercel.app",
  );
  expect(within(card).getByRole("link", { name: "Backend" })).toHaveAttribute(
    "href",
    "https://github.com/SantiagoArteche/ober-api",
  );
  await user.click(screen.getByRole("link", { name: "Volver" }));
  expect(window.location.pathname).toBe("/");
  expect(screen.getByRole("heading", { name: /Hola, soy/ })).toBeVisible();
});

it("converts the weather response from Kelvin to Celsius", async () => {
  render(<App />);
  expect(await screen.findByText("21°C")).toBeVisible();
});

it("keeps the location and hides invalid temperatures when the weather request fails", async () => {
  const failure = new Error("Offline");
  vi.mocked(fetch).mockRejectedValueOnce(failure);
  await act(async () => {
    render(<App />);
  });
  expect(fetch).toHaveBeenCalledOnce();
  expect(screen.getByText(/Rosario, AR/)).toBeVisible();
  expect(screen.queryByText(/°C/)).not.toBeInTheDocument();
});

it("sends only the prompt to the chat function and handles service errors", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Chat" }));
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole("textbox");
  vi.mocked(fetch).mockResolvedValueOnce(
    Response.json({ text: "**Saludos**" }),
  );
  await user.type(input, " Hola {Enter}");
  expect(await dialog.findByText("Saludos")).toBeVisible();
  expect(fetch).toHaveBeenLastCalledWith("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: "Hola" }),
  });
  vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
  await user.type(input, "Otra pregunta{Enter}");
  expect(await dialog.findByText(/No pude responder/)).toBeVisible();
});

it("opens and closes the chat without submitting a request", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Chat" }));
  const dialog = screen.getByRole("dialog", { name: "Chat" });
  expect(within(dialog).getByRole("button", { name: "Enviar" })).toBeDisabled();
  await user.click(within(dialog).getByRole("button", { name: "Cerrar" }));
  expect(dialog).not.toBeVisible();
});

it("links WhatsApp to the Argentine mobile number in international format", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
    "href",
    "https://wa.me/5493413650110",
  );
});
