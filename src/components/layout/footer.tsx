import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { footerNav, siteConfig } from "@/lib/site";

/**
 * Pie de página.
 *
 * En el móvil se queda en la línea legal: una app no tiene pie, y los mismos
 * enlaces, con los mismos grupos, están en el menú «Más» de la barra de
 * pestañas. Siguen en el HTML —solo se esconden— porque son también la red de
 * enlaces internos que recorre un buscador.
 */
export function Footer() {
  return (
    <footer className="border-line bg-canvas mt-12 border-t md:mt-20">
      <Container className="py-6 md:py-12">
        <div className="hidden gap-10 md:grid md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="text-ink-soft mt-4 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="text-ink text-sm font-semibold">{group.title}</h2>
              <ul className="mt-3 space-y-0.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-soft hover:text-primary inline-flex min-h-9 items-center text-sm transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-ink-muted flex flex-col gap-2 text-center text-xs md:border-line md:mt-10 md:flex-row md:items-center md:justify-between md:border-t md:pt-6 md:text-left md:text-sm">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Hecho por{" "}
            {/*
              Enlace a la marca madre: sin nofollow ni noreferrer, une este
              subdominio a Codezun para los buscadores y la analítica de
              codezun.com ve de dónde llega la visita.
            */}
            <a
              href="https://codezun.com"
              target="_blank"
              rel="noopener"
              className="hover:text-primary underline underline-offset-2 transition-colors duration-150"
            >
              Codezun
            </a>
            .
          </p>
          <p>
            Tus datos se guardan solo en tu navegador. Sin registro, sin
            servidores.{" "}
            {/*
              El enlace a /llms.txt es lo que hace que ese archivo se
              descubra: su ruta está convenida, pero un rastreador solo la
              pide si sabe que existe, y robots.txt no tiene ningún campo
              donde anunciarla.
            */}
            <a
              href="/llms.txt"
              className="hover:text-primary underline underline-offset-2 transition-colors duration-150"
              title="Resumen del sitio en texto plano, para modelos de lenguaje"
            >
              llms.txt
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
