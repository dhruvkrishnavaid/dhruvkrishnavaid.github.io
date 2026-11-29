import { TanStackDevtools } from "@tanstack/react-devtools";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import ErrorComponent from "@/components/ErrorComponent";
import NotFoundComponent from "@/components/NotFoundComponent";

import "../styles.css";

const SITE_URL = "https://dhruvkrishnavaid.github.io";
const TITLE =
  "Dhruv Krishna Vaid | Freelance full-stack developer for small businesses";
const DESCRIPTION =
  "Independent full-stack developer and API architect. I build and look after websites, online booking, automations and backends for small businesses, from audit to monthly care plan.";

const STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Dhruv Krishna Vaid",
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/images/og-image.png`,
  email: "dhruvkrishnavaid@gmail.com",
  areaServed: "Worldwide (remote)",
  founder: { "@type": "Person", name: "Dhruv Krishna Vaid" },
  sameAs: [
    "https://github.com/dhruvkrishnavaid",
    "https://linkedin.com/in/dhruvkrishnavaid",
  ],
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Dhruv Krishna Vaid" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Dhruv Krishna Vaid" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: `${SITE_URL}/images/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Dhruv Krishna Vaid, freelance full-stack developer",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}/images/og-image.png` },
      { name: "msapplication-TileColor", content: "#050a11" },
      {
        name: "msapplication-TileImage",
        content: "/images/mstile-144x144.png",
      },
      { name: "theme-color", content: "#050a11" },
      { name: "msapplication-config", content: "/browserconfig.xml" },
    ],
    scripts: [{ type: "application/ld+json", children: STRUCTURED_DATA }],
    links: [
      { rel: "preload", as: "image", href: "/images/hero-banner.png" },
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "icon", href: "/images/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/images/favicon.ico", sizes: "48x48" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/images/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/images/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/images/android-chrome-192x192.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/images/favicon-16x16.png",
      },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "mask-icon",
        href: "/images/safari-pinned-tab.svg",
        color: "#86a9c9",
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
