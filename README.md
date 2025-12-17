# Summify — Build. Scale. Simplify.

A modern, premium developer portfolio and SaaS-ready website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design** - Clean, minimal UI with glassmorphism effects and subtle gradients
- **Smooth Animations** - Framer Motion-powered micro-interactions and scroll animations
- **Dark Mode** - Full light/dark theme support with system preference detection
- **Responsive** - Mobile-first design that looks great on all devices
- **SEO Optimized** - Proper metadata, semantic HTML, and performance optimizations
- **Type Safe** - Built with TypeScript for better developer experience
- **Accessible** - WCAG compliant with proper ARIA labels and keyboard navigation

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **UI Components:** shadcn/ui
- **Fonts:** Geist Sans & Geist Mono

## Project Structure

```
summify/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── layout.tsx                # Root layout with theme provider
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── navbar.tsx                # Sticky navigation with theme toggle
│   ├── hero-section.tsx          # Hero with animated background
│   ├── about-section.tsx         # About with highlights
│   ├── services-section.tsx      # Services grid
│   ├── tech-stack-section.tsx    # Tech badges
│   ├── projects-section.tsx      # Project showcase
│   ├── testimonials-section.tsx  # Client testimonials
│   ├── blog-section.tsx          # Blog posts preview
│   ├── cta-section.tsx           # Call-to-action
│   ├── contact-section.tsx       # Contact form
│   ├── footer.tsx                # Footer with links
│   └── theme-provider.tsx        # Theme context provider
├── public/                       # Static assets
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or download the project:**

```bash
# Using the shadcn CLI (recommended)
npx shadcn@latest init summify
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the Vercel Platform:

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Deploy with one click

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

- **Netlify:** Connect your Git repository
- **Railway:** Deploy from GitHub
- **Cloudflare Pages:** Connect your repository
- **Self-hosted:** Build and serve with:

```bash
npm run build
npm start
```

## Customization

### Update Content

1. **Hero Section** - Edit `components/hero-section.tsx`
2. **Services** - Modify the `services` array in `components/services-section.tsx`
3. **Tech Stack** - Update `techStacks` in `components/tech-stack-section.tsx`
4. **Projects** - Edit the `projects` array in `components/projects-section.tsx`
5. **Testimonials** - Modify `testimonials` in `components/testimonials-section.tsx`
6. **Blog Posts** - Update `blogPosts` in `components/blog-section.tsx`

### Change Colors

Edit the color variables in `app/globals.css`:

```css
:root {
  --primary: oklch(...);
  --secondary: oklch(...);
  --accent: oklch(...);
}
```

### Add New Sections

1. Create a new component in `components/`
2. Import and add it to `app/page.tsx`
3. Add navigation link in `components/navbar.tsx`

## Contact Form Setup

The contact form currently logs submissions to the console. To enable actual email sending:

1. Choose an email service (SendGrid, Resend, Postmark, etc.)
2. Add API key to environment variables
3. Update `app/api/contact/route.ts` with your email logic

Example with Resend:

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'onboarding@resend.dev',
  to: 'hello@summify.dev',
  subject: subject,
  html: `<p>From: ${name} (${email})</p><p>${message}</p>`
});
```

## Performance Optimization

- Uses Next.js Image component for optimized images
- Implements code splitting and lazy loading
- Framer Motion animations are hardware-accelerated
- Tailwind CSS purges unused styles in production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for your portfolio or commercial projects.

## Credits

Built with [v0.dev](https://v0.dev) by Vercel.

---

**Made with ❤️ by Summify**
