import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Home, MessageCircle, AlertTriangle } from "lucide-react";

import appCss from "../styles.css?url";
import faviconIcon from "../assets/favicon.ico";
import favicon16 from "../assets/favicon-16x16.png";
import favicon32 from "../assets/favicon-32x32.png";
import appleTouchIcon from "../assets/apple-touch-icon.png";
import siteWebmanifest from "../assets/site.webmanifest";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden px-4">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-hero-gradient opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-secondary/40 pixel-border p-8 md:p-16 text-center backdrop-blur-md shadow-2xl relative overflow-hidden alliance-card-glow">
          {/* Top Banner */}
          <div className="absolute top-0 inset-x-0 h-2 bg-destructive/80" />

          <div className="inline-flex items-center justify-center w-20 h-20 bg-destructive/10 rounded-xl pixel-border mb-8 animate-pulse">
            <AlertTriangle className="w-10 h-10 text-destructive" />
          </div>

          <h1 className="font-pixel text-6xl md:text-8xl text-primary text-shadow-pixel mb-6">
            404
          </h1>

          <h2 className="font-pixel text-xl md:text-2xl text-foreground mb-4">
            DIMENSION NOT FOUND
          </h2>

          <p className="font-mc text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-lg mx-auto">
            Looks like you wandered past the world border. The page you're looking for doesn't exist
            or the portal is closed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-3 font-pixel text-xs bg-primary text-primary-foreground px-6 sm:px-8 py-4 sm:py-5 pixel-border hover:-translate-y-1 transition-transform group enchant-glint w-full sm:w-auto justify-center"
            >
              <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
              BACK TO SPAWN
            </Link>

            <a
              href="https://discord.gg/cWrcb2gJfh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-pixel text-xs bg-secondary text-foreground px-6 sm:px-8 py-4 sm:py-5 pixel-border hover:-translate-y-1 transition-transform group w-full sm:w-auto justify-center hover:bg-secondary/80"
            >
              <MessageCircle className="w-4 h-4 group-hover:rotate-12 transition-transform text-[#5865F2]" />
              CONTACT STAFF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SMPN 46 Project Minecraft - PROJECT SMP 46 Surabaya" },
      {
        name: "description",
        content:
          "A Minecraft community exclusively for SMPN 46 Surabaya students. Registration opens December 7, 2026 at 3:00 PM WIB after the odd semester assessments, and closes December 21 at 11:59 PM WIB.",
      },
      { name: "author", content: "Project SMP 46" },
      { property: "og:title", content: "PROJECT SMP 46 – Build Together in Minecraft" },
      {
        property: "og:description",
        content:
          "Registration opens December 7, 2026 at 3:00 PM WIB after the odd semester assessments and closes December 21 at 11:59 PM WIB.",
      },
      {
        property: "og:image",
        content: "https://smpn46projectminecraft.biz.id/og-image.jpg",
      },
      { property: "og:image:width", content: "800" },
      { property: "og:image:height", content: "800" },
      {
        property: "og:url",
        content: "https://smpn46projectminecraft.biz.id/",
      },
      { property: "og:site_name", content: "Project SMP 46" },
      { property: "og:locale", content: "id_ID" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "PROJECT SMP 46 – Build Together in Minecraft" },
      {
        name: "twitter:description",
        content:
          "Registration opens December 7, 2026 at 3:00 PM WIB after the odd semester assessments and closes December 21 at 11:59 PM WIB.",
      },
      { name: "theme-color", content: "#0a1a4a" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://smpn46projectminecraft.biz.id/",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700;800;900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: faviconIcon,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: favicon16,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: favicon32,
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: appleTouchIcon,
      },
      {
        rel: "manifest",
        href: siteWebmanifest,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <meta name="wot-verification" content="111bb98789d44a4e558f" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
