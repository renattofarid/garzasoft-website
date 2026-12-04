# Sección PRODUCTOS: pendientes y resueltos

Última actualización: 2026-12-04

## Resueltos (en el código de garzasoft)

Archivos: `app/productos/page.tsx` y `app/servicios/page.tsx`.

- [x] 360Sys: "Sistema" cambiado por "Software"
- [x] Pulso Plus: "Sistema" cambiado por "Software"
- [x] Comprobante-e: agregado "SUNAT"
- [x] Gestiobras: "Software para gestión de proyectos en empresas constructoras"
- [x] MR.SOFT Tree: "Plataforma empresarial de presentación de empresas"
- [x] Vuelvo+ agregado (naranja `#f97316`, https://www.vuelvomas.com/, captura provisional `public/productos/vuelvomas.png`)
- [x] Orden de la lista igual al pedido
- [x] Pelukeros y Gestiobras ocultos con `hidden: true`, en `/productos` y en `/servicios`
- [x] Historial Peludo y NextCont agregados con datos provisionales y ocultos (`hidden: true`)
- [x] Descripciones de `/servicios` alineadas con las de `/productos`
- [x] `tsc` sin errores nuevos (solo los de `components/ui/calendar.tsx`, que ya existían)

## Pendientes

### Código
- [ ] Revisar en el navegador `/productos` y `/servicios`
- [ ] Reemplazar la captura provisional de Vuelvo+ por la real
- [x] Historial Peludo: URL (https://www.historialpeludo.com/), captura y color puestos; visible en `/productos`
- [ ] Historial Peludo: agregarlo a `/servicios` (falta el archivo del logo)
- [x] NextCont: URL (https://www.nextcont.com.pe/), captura y color puestos; visible en `/productos` de ambas webs
- [ ] NextCont: agregarlo a `/servicios` (falta el archivo del logo)
- [ ] Pelukeros y Gestiobras: quitar `hidden` cuando sus webs estén terminadas (en los dos archivos)
- [ ] Confirmar el texto de `caption` de Vuelvo+ (redactado por mí)

### mrsoftperu.com
- [x] Modelo de `/productos` de garzasoft copiado en `C:\laragon\www\mr-soft` (`src/app/productos/page.tsx`)
- [x] Misma lista, textos y ocultaciones; Historial Peludo con su URL
- [ ] Confirmar el enlace de Pulso Plus: mrsoftperu usa https://www.pulsoplus.net/ y garzasoft https://pulso-web-ten.vercel.app/
- [ ] Revisar en el navegador y publicar

### Webs de cada plataforma (coordinación)
- [ ] Historial Peludo: confirmar con Alex y Alvaro que el logo de la web es el definitivo
- [x] Historial Peludo: web descriptiva publicada en https://www.historialpeludo.com/
- [x] NextCont: web publicada en https://www.nextcont.com.pe/
- [ ] Vuelvo+: publicar la web descriptiva con José Luis y Alex (ya está desarrollada). El enlace actual lleva al login de clientes.
- [ ] Pelukeros: completar los textos de la web
- [ ] Gestiobras: completar los textos de la web
