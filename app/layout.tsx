import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Éclat & Ambition — L'Empire Digital avec Élégance",
  description: "Découvrez l'art de la revente numérique et du développement personnel pour transformer votre lifestyle et bâtir un empire digital avec élégance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <footer style={{ background: "#3d0202", color: "#FFDBC2", padding: "80px 48px 48px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 48 }}>
            <div>
              <div style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "1.8rem", fontWeight: 800, fontStyle: "italic", color: "#FFBF92", marginBottom: 16 }}>Éclat&amp;Ambition</div>
              <p style={{ color: "rgba(255,219,194,.6)", lineHeight: 1.8, fontStyle: "italic", fontSize: "0.95rem" }}>L&apos;art de bâtir un empire digital avec élégance et audace.</p>
            </div>
            <div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFBF92", marginBottom: 20 }}>Navigation</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {[["Blog", "/blog"], ["Lifestyle", "/lifestyle"], ["Business en ligne", "/business-en-ligne"], ["Formation", "/formation"], ["Contact", "/contact"], ["Admin", "/admin"]].map(([l, h]) => (
                  <li key={h}><a href={h} style={{ color: "rgba(255,219,194,.6)", textDecoration: "none", fontSize: "0.92rem" }}>{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFBF92", marginBottom: 20 }}>Suivez-nous</div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 32 }}>
                {["Instagram", "TikTok", "Pinterest"].map(s => (<a key={s} href="#" style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,219,194,.5)", border: "1px solid rgba(255,219,194,.2)", padding: "6px 14px", textDecoration: "none" }}>{s}</a>))}
              </div>
              <p style={{ color: "rgba(255,219,194,.3)", fontSize: "0.72rem" }}>© 2025 Éclat & Ambition. Tous droits réservés.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
