import { Cart, Heart, Search, User } from "iconoir-react";
import Image from "next/image";
import Link from "next/link";
import { mainNavigation, type NavigationItem } from "./navigation";

export interface HeaderPromo {
  text: string;
  /** Highlighted text at the end of the message. */
  ctaLabel?: string;
  href: string;
}

export interface HeaderProps {
  /** Message of the top bar. Without it the bar is not rendered. */
  promo?: HeaderPromo;
  navigation?: NavigationItem[];
  /** Units in the cart. The badge is hidden at 0. */
  cartCount?: number;
}

const focusClasses = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const iconLinkClasses = `relative flex size-6 items-center justify-center hover:opacity-80 ${focusClasses}`;

/**
 * Store header: promo bar, logo, search, account links and main menu.
 * Server Component: the search is a plain GET form, so it works without JavaScript.
 */
export function Header({ promo, navigation = mainNavigation, cartCount = 0 }: HeaderProps) {
  const cartLabel = cartCount > 0 ? `Carrito, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}` : "Carrito";

  return (
    <header className="bg-primary-900 text-white">
      {promo && (
        <Link
          href={promo.href}
          className="block bg-lime-900 px-4 py-1.5 text-center text-xs leading-[18px] tracking-[-0.05em] text-black focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-900"
        >
          {promo.text}{" "}
          {promo.ctaLabel && <span className="font-bold text-purple-900">{promo.ctaLabel}</span>}
        </Link>
      )}

      <div className="border-b border-white">
        <div className="mx-auto flex max-w-[1172px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 lg:h-[59px] lg:flex-nowrap lg:py-0">
          <Link href="/" className={`shrink-0 ${focusClasses}`}>
            <Image src="/images/logo-white.svg" alt="La Farmacia Homeopática, inicio" width={201} height={33} loading="eager" />
          </Link>

          <form action="/buscar" role="search" className="order-last w-full lg:order-none lg:mr-auto lg:ml-16 lg:w-[562px]">
            <div className="flex h-[29px] items-center bg-white pr-2 pl-[13px] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white">
              <input
                type="search"
                name="q"
                required
                aria-label="Buscar productos"
                placeholder="Busca tu producto aquí"
                className="min-w-0 flex-1 bg-transparent text-xs leading-[18px] tracking-[-0.05em] text-black outline-none placeholder:text-grey-400"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="flex size-6 cursor-pointer items-center justify-center text-grey-400 hover:text-primary-900 focus-visible:outline-2 focus-visible:outline-primary-900"
              >
                <Search aria-hidden className="size-[18px]" />
              </button>
            </div>
          </form>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/cuenta" aria-label="Mi cuenta" className={iconLinkClasses}>
              <User aria-hidden strokeWidth={1.8} className="size-6" />
            </Link>
            <Link href="/favoritos" aria-label="Favoritos" className={iconLinkClasses}>
              <Heart aria-hidden strokeWidth={1.8} className="size-6" />
            </Link>
            <Link href="/carrito" aria-label={cartLabel} className={iconLinkClasses}>
              <Cart aria-hidden strokeWidth={1.8} className="size-6" />
              {cartCount > 0 && (
                <span
                  aria-hidden
                  className="absolute -top-1 -right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-badge px-0.5 text-[10px] leading-none font-semibold"
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Below desktop width the menu scrolls sideways. */}
      <nav aria-label="Categorías" className="overflow-x-auto">
        <ul className="mx-auto flex w-max lg:gap-2">
          {navigation.map(({ label, href, highlighted }) => (
            <li key={href}>
              <Link
                href={href}
                className={
                  "flex h-[30px] items-center text-c1 font-semibold whitespace-nowrap transition-colors " +
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white " +
                  (highlighted ? "bg-pink-900 px-6 hover:bg-pink-700" : "px-4 hover:bg-primary-800")
                }
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
