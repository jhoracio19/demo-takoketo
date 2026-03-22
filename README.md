# Takoketo 🌮

Landing page moderna para **Takoketo** — tacos naturales y rancheros.

Construida con **Angular v20** + **Tailwind CSS v4.1**.

---

## Stack

- Angular v20 (standalone components, control flow `@for`)
- Tailwind CSS v4.1 (con `@theme` CSS-native config)
- TypeScript 5.8
- Google Fonts: Playfair Display + DM Sans

---

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm start
# Abre http://localhost:4200
```

## Build de producción

```bash
npm run build
# Salida en dist/takoketo/
```

---

## Estructura

```
src/
├── app/
│   ├── hero/          → Hero section (título, subtítulo, CTA principal)
│   ├── menu/          → Sección menú (2 items con precios)
│   ├── cta/           → Sección final de conversión
│   ├── whatsapp-fab/  → Botón flotante de WhatsApp
│   ├── app.component.ts
│   └── app.config.ts
├── styles.css         → Tailwind v4 + @theme tokens
└── index.html
```

---

## Personalización rápida

### Cambiar número de WhatsApp
Busca `529999999999` en todos los componentes y reemplázalo con tu número real (formato internacional sin `+`).

### Cambiar nombre/ciudad
En `cta.component.ts`, actualiza el footer:
```
Takoketo · Tlaxcala
```

### Cambiar precios
En `menu.component.ts`, edita el array `menuItems`.

---

## Deploy en Vercel

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Build
npm run build

# 3. Deploy
vercel --prod
```

Apunta el output a `dist/takoketo/browser`.
