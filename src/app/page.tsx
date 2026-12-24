import { Header } from "@/components/layout";

// Sample content from Figma until the CMS and the cart exist.
const samplePromo = {
  text: "Espacio para la promo activa del mes o de la semana,",
  ctaLabel: "incluyendo CTA",
  href: "/promociones",
};

export default function Home() {
  return (
    <>
      <Header promo={samplePromo} cartCount={1} />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <h1 className="text-h4 text-black">La Farmacia Homeopática</h1>
        <p className="max-w-md text-b1 text-grey-600">Tienda en línea en construcción.</p>
      </main>
    </>
  );
}
