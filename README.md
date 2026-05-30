# Aura Design Agency

A modern, premium design agency website built with Next.js App Router and Tailwind CSS v4. It features a sleek glassmorphism design, fluid micro-animations, and full support for Light and Dark modes.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, version 16.2.6)
- **UI Library:** [React](https://reactjs.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (using the new `@theme` configuration and native CSS variables)
- **Theming:** `next-themes` (for robust Light/Dark mode switching without hydration mismatch)
- **Fonts:** Custom Google Fonts (Inter & Outfit) loaded via `next/font`

## 📦 Setup Instructions

1. **Clone or Download the Repository:**
   Ensure you are in the project root directory (`design-agency`).

2. **Install Dependencies:**
   Run the following command to install all required npm packages:
   ```bash
   npm install
   ```

3. **Run the Development Server:**
   Start the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

4. **Build for Production:**
   To create an optimized production build:
   ```bash
   npm run build
   npm start
   ```

## ✨ Additional Features

- **Multi-Page Routing:** The application uses Next.js App Router for fast, client-side navigation between different sections (`/`, `/services`, `/portfolio`, `/contact`).
- **Dynamic Light/Dark Mode:** A custom toggle switch in the navigation bar allows users to switch between a premium dark theme (`#050505`) and a clean slate light theme (`#f8fafc`). User preferences are saved locally.
- **Glassmorphism Aesthetics:** Utilizes native CSS `color-mix` to create beautiful, translucent glass overlays that adapt perfectly to the current active theme.
- **Interactive Micro-Animations:** Custom Tailwind keyframes (`animate-float`, `animate-slide-up`, `animate-fade-in`) are applied to Hero elements and Service cards for a highly engaging user experience.
- **Client-Side Form Validation:** The Contact page features a simulated submission process with error handling and success state feedback.

## 💡 Assumptions Made
- The portfolio images (`fintechdash.png`, etc.) are placed in the `/public` directory to be served properly by the Next.js `<Image>` component.
- The application does not require a backend for the contact form in its current iteration; it relies on simulated state transitions for demonstration purposes.
- Network access for local development was specifically allowed by modifying `next.config.mjs` to include the local IP in `allowedDevOrigins`.
