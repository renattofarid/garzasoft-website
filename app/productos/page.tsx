"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/HeroSection";
import Iphone15Pro from "@/components/magicui/iphone-15-pro";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Product = {
  id: string;
  name: string;
  quantity?: number;
  description: string;
  caption: string;
  image: string;
  href: string;
  highlightColor: string;
  badgeColor: string;
  hidden?: boolean;
};

const ALL_PRODUCTS: Product[] = [
  {
    id: "gesrest",
    name: "GESREST",
    quantity: 150,
    description: "Software para gestión de restaurantes",
    caption:
      "Nuestra plataforma GESREST está disponible para venta en salón, venta por Delivery, venta por aplicativo, considerando ingresos por pago en efectivo, tarjeta, transferencia, billeteras digitales.",
    image: "/productos/gesrest.png",
    href: "https://www.gesrest.net/",
    highlightColor: "#fe6055",
    badgeColor: "#fe6055",
  },
  {
    id: "360sys",
    name: "360Sys",
    quantity: 60,
    description: "Software de gestión empresarial",
    caption:
      "La plataforma que facilita la atención en tu Punto de Venta. Ideal para mini mercado, ferretería, farmacia, panadería, heladería y similares",
    image: "/productos/360sys.png",
    href: "https://360sys.com.pe/",
    highlightColor: "#3dd22d",
    badgeColor: "#3dd22d",
  },
  {
    id: "hotelhub",
    name: "Hotel HUB",
    quantity: 20,
    description: "Plataforma de gestión hotelera",
    caption:
      "Hotel HUB es una plataforma tecnológica integral desarrollada para lograr la mejor experiencia del huésped en tu alojamiento.",
    image: "/productos/hotelhub.png",
    href: "https://www.hotelhub.com.pe/",
    highlightColor: "#0a88cd",
    badgeColor: "#0a88cd",
  },
  {
    id: "pulsoplus",
    name: "Pulso Plus",
    quantity: 20,
    description: "Software de gestión de salud",
    caption:
      "Pulso+ es una plataforma tecnológica integral desarrollada para mejorar la calidad de vida de millones de personas y familias a través de la gestión de datos y la automatización de procesos en empresas dedicadas al servicio de salud.",
    image: "/productos/pulsoplus.png",
    href: "https://pulso-web-ten.vercel.app/",
    highlightColor: "#112464",
    badgeColor: "#112464",
  },
  {
    id: "vuelvo",
    name: "Vuelvo+",
    description:
      "Software para automatizar estrategias de fidelización de clientes",
    caption:
      "Una cuenta, todos tus sellos. Tus clientes ingresan con su DNI a sus cartillas de fidelización y tu negocio automatiza sus estrategias de recompra.",
    image: "/productos/vuelvomas.png",
    href: "https://www.vuelvomas.com/",
    highlightColor: "#f97316",
    badgeColor: "#f97316",
  },
  {
    id: "historialpeludo",
    name: "Historial Peludo",
    description:
      "Aplicación móvil para llevar el seguimiento de la salud de nuestra mascota",
    caption:
      "Lleva el historial de salud de tu mascota en un solo lugar: vacunas, consultas y recordatorios.",
    // PROVISIONAL: falta logo (Alex y Alvaro), URL, captura y color definitivos.
    image: "/productos/vuelvomas.png",
    href: "#",
    highlightColor: "#14b8a6",
    badgeColor: "#14b8a6",
    hidden: true,
  },
  {
    id: "comprobantee",
    name: "Comprobante-e",
    quantity: 500,
    description: "Generador de comprobantes electrónicos SUNAT",
    caption:
      "Emite tus facturas y boletas electrónicas con seguridad, sin contratiempos y desde cualquier lugar.",
    image: "/productos/comprobantee.png",
    href: "https://comprobante-e.com/",
    highlightColor: "#cd3b27",
    badgeColor: "#cd3b27",
  },
  {
    id: "nextcont",
    name: "NextCont",
    description:
      "Plataforma de software contable: Registro de Compras, Registro de Ventas, Libro Diario, Libro Caja Bancos, Libro Mayor",
    caption:
      "Plataforma de software contable para llevar tus registros y libros electrónicos en un solo lugar.",
    // PROVISIONAL: falta URL (web de Esgardo), captura y color definitivos.
    image: "/productos/vuelvomas.png",
    href: "#",
    highlightColor: "#2563eb",
    badgeColor: "#2563eb",
    hidden: true,
  },
  {
    id: "gestiobras",
    name: "Gestiobras",
    description: "Software para gestión de proyectos en empresas constructoras",
    caption:
      "Centraliza la gestión de tus proyectos de construcción: obras, personal, materiales, presupuestos y documentación en una sola plataforma.",
    image: "/productos/gestiobras.png",
    href: "https://www.gestiobras.com/",
    hidden: true,
    highlightColor: "#e8620f",
    badgeColor: "#e8620f",
  },
  {
    id: "mrsofttree",
    name: "MR.SOFT Tree",
    description: "Plataforma empresarial de presentación de empresas",
    caption:
      "Reúne en un solo enlace los catálogos, videos y códigos QR de tu empresa, con tu marca y gestionados desde un solo panel.",
    image: "/productos/mrsofttree.png",
    href: "https://www.mrsoft-tree.com/",
    highlightColor: "#7c3aed",
    badgeColor: "#7c3aed",
  },
  {
    id: "pelukeros",
    name: "Pelukeros",
    description: "Software para peluquerías y barberías",
    caption:
      "Citas, equipo, inventario y boletas electrónicas en una sola plataforma hecha para el negocio peruano.",
    image: "/productos/pelukeros.png",
    href: "https://www.pelukeros.net/",
    hidden: true,
    highlightColor: "#b8892f",
    badgeColor: "#b8892f",
  },
];

const PRODUCTS = ALL_PRODUCTS.filter((p) => !p.hidden);

export default function Page() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      sectionsRef.current.forEach((section, i) => {
        if (!section) return;

        const fromX = i % 2 === 0 ? -100 : 100;

        gsap.fromTo(
          section.querySelector(".product-content"),
          { opacity: 0, x: fromX },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          section.querySelector(".product-image"),
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <HeroSection title="Productos" />

      {PRODUCTS.map((product, i) => (
        <section
          key={product.id}
          ref={(el) => {
            sectionsRef.current[i] = el;
          }}
          className="bg-[#edf5f4] py-16 px-4 border-b border-gray-100"
        >
          <div className="max-w-6xl mx-auto">
            <div
              className={`grid md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="product-content">
                <div
                  className="font-semibold text-sm uppercase tracking-wide mb-4"
                  style={{ color: product.highlightColor }}
                >
                  {product.name}
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-[#000000] mb-6">
                  {product.description.split(":")[0]}
                </h2>

                <p className="text-[#6e7676] text-lg leading-relaxed mb-8">
                  {product.caption}
                </p>

                <Link href={product.href} target="_blank">
                  <Button
                    className={cn(
                      "text-black font-semibold px-8 py-3 rounded-lg flex items-center gap-2",
                      product.highlightColor && "border-2 border-solid"
                    )}
                    style={{
                      borderColor: product.highlightColor,
                      backgroundColor: product.highlightColor,
                      color: "#ffffff",
                    }}
                  >
                    Visitar {product.name}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <div className="relative product-image">
                <div className="relative mx-auto w-80">
                  <Iphone15Pro className="size-full" src={product.image} />
                  <div
                    className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4 border-2"
                    style={{ borderColor: product.badgeColor }}
                  >
                    <div className="text-sm text-center">
                      <div className="text-gray-600">
                        {product.quantity
                          ? `Más de ${product.quantity} usuarios confían en`
                          : "Conoce"}
                      </div>
                      <div
                        className="font-bold"
                        style={{ color: product.badgeColor }}
                      >
                        {product.name}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </div>
  );
}
