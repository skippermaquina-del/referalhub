import Link from "next/link";
import { headers } from "next/headers";
import { business } from "@/data/allegiant";

const ALLEGIANT_HOST = "allegiantappliance.com";

/**
 * Página 404 de toda la app. Esta app sirve varios sitios, así que en el
 * dominio de Allegiant muestra su propia página (con teléfono) y en los demás
 * una neutra, sin el nombre de ningún sitio.
 */
export default async function NotFound() {
  const host = ((await headers()).get("host") ?? "").toLowerCase();

  if (host.endsWith(ALLEGIANT_HOST)) {
    return (
      <main
        lang="en"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          padding: "48px 20px",
          textAlign: "center",
          background: "#08101e",
          color: "#f4efe6",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        }}
      >
        <title>Page not found | Allegiant Appliances</title>
        <meta name="description" content="This page doesn't exist. Call Allegiant Appliances at (323) 578-4010 or go back to the home page." />
        <p style={{ margin: 0, letterSpacing: "0.2em", textTransform: "uppercase", color: "#f26f21", fontSize: 13 }}>
          Allegiant Appliances
        </p>
        <h1 style={{ margin: 0, fontSize: 40, fontWeight: 400 }}>This page doesn&apos;t exist</h1>
        <p style={{ margin: 0, maxWidth: 460, lineHeight: 1.6, color: "#c9cfdb" }}>
          The link may be old or mistyped. If an appliance needs repair, call us or go back to the home page.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 8 }}>
          <a
            href={`tel:${business.phoneHref}`}
            style={{ background: "#f26f21", color: "#08101e", padding: "16px 26px", textDecoration: "none", fontWeight: 500 }}
          >
            Call {business.phoneDisplay}
          </a>
          <Link href="/" style={{ border: "1px solid #f26f21", color: "#f4efe6", padding: "16px 26px", textDecoration: "none" }}>
            Home page
          </Link>
          <Link href="/allegiant/services" style={{ border: "1px solid #3a4660", color: "#f4efe6", padding: "16px 26px", textDecoration: "none" }}>
            Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <title>Page not found</title>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Page not found</h1>
        <p style={{ marginTop: 12 }}>
          <Link href="/">Go to the home page</Link>
        </p>
      </div>
    </main>
  );
}
