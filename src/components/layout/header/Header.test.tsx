import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  it("links the logo to the home page", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "La Farmacia Homeopática, inicio" })).toHaveAttribute("href", "/");
  });

  it("sends the search to the results page", () => {
    render(<Header />);

    const search = screen.getByRole("search");
    expect(search).toHaveAttribute("action", "/buscar");
    expect(within(search).getByRole("searchbox", { name: "Buscar productos" })).toHaveAttribute("name", "q");
    expect(within(search).getByRole("button", { name: "Buscar" })).toHaveAttribute("type", "submit");
  });

  it("shows the main menu with promotions last", () => {
    render(<Header />);

    const links = within(screen.getByRole("navigation", { name: "Categorías" })).getAllByRole("link");
    expect(links).toHaveLength(8);
    expect(links.at(-1)).toHaveAttribute("href", "/promociones");
  });

  it("accepts another menu", () => {
    render(<Header navigation={[{ label: "Blog", href: "/blog" }]} />);

    expect(within(screen.getByRole("navigation")).getAllByRole("link")).toHaveLength(1);
  });

  it.each([
    [0, "Carrito"],
    [1, "Carrito, 1 producto"],
    [120, "Carrito, 120 productos"],
  ])("announces a cart with %i units", (count, name) => {
    render(<Header cartCount={count} />);

    expect(screen.getByRole("link", { name })).toHaveAttribute("href", "/carrito");
  });

  it("only shows the badge when the cart has units", () => {
    const { rerender } = render(<Header />);
    expect(screen.queryByText("0")).not.toBeInTheDocument();

    rerender(<Header cartCount={120} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("renders the promo bar only when there is a promo", () => {
    const { rerender } = render(<Header />);
    expect(screen.queryByRole("link", { name: /envío/i })).not.toBeInTheDocument();

    rerender(<Header promo={{ text: "Envío gratis,", ctaLabel: "ver más", href: "/promociones" }} />);
    expect(screen.getByRole("link", { name: "Envío gratis, ver más" })).toHaveAttribute("href", "/promociones");
  });
});
