# Rofiqul Islam Rimon — Personal Portfolio

Next.js (React) frontend + PHP contact-form backend, built for static export
so it runs on Hostinger shared hosting (no Node server required in production).

## Motion and interactions

- Scroll progress indicator at the top of the viewport.
- Scroll-triggered section and card reveals using IntersectionObserver.
- Subtle pointer-based 3D tilt and hover lighting on cards.
- Animated workflow node graph, availability indicator and hero entrance.
- Project detail modal with keyboard-friendly native controls.
- Reduced-motion preferences are respected.
- Motion is progressive enhancement; the page remains visible without JavaScript.

## Structure

```
app/
  layout.js          Root layout, SEO metadata, fonts, theme init and shared UI
  page.js            Home — Hero, About, Services, Engine, Projects, Skills, Contact
  globals.css        Design tokens, responsive styles and motion layer
components/
  MotionEffects.js   Scroll reveal, progress bar and pointer interactions
  Header.js          Responsive navigation and scroll-spy
  Hero.js            Animated introduction and workflow graph
  Projects.js        Project cards and detail modal
  Contact.js         PHP-backed contact form
  ...                About, Services, Engine, Skills, Footer and theme components
php/
  contact.php        Contact endpoint for static hosting
  src/               Validation, database and mailer classes
public/
  icon.svg, robots.txt, sitemap.xml
```

## Local development

```bash
npm ci
npm run dev
``

## Production build

```bash
npm run build
```

The Next.js config uses `output: 'export'`, producing a static `out/` directory.

## Hostinger deployment

1. Run `npm run build`.
2. Upload the contents of `out/` to `public_html/`.
3. Upload the PHP backend files beside the generated `index.html`.
4. Configure the database credentials in the server-side PHP config file.
5. Import `php/schema.sql` using phpMyAdmin.

## Site identity

Canonical domain: https://rofiqulislamrimon.com

Update copy and verified project details in `components/`. Do not publish placeholder email addresses, fake project metrics or credentials.
