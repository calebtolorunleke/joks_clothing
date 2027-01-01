# JOKS CLOTHING

**Luxury fashion. Contemporary expression. Personal style.**

JOKS Clothing is a premium contemporary menswear brand focused on refined style, quality craftsmanship, and individuality.

This repository contains the source code for the JOKS Clothing storefront, providing customers with an elegant and responsive experience for exploring collections, viewing products, and requesting personalised quotations.

## About the Project

The storefront brings together ready-to-wear collections and bespoke fashion experiences through a luxury-focused digital presence.

## Key Features

- Responsive luxury fashion homepage.
- Ready-to-wear shop and collection browsing.
- Interactive product category filtering.
- Individual product detail pages.
- Product image galleries.
- Product options and customisation selections.
- Shopping bag with add, update, and remove functionality.
- Persistent shopping bag data.
- Email-based quotation requests.
- Shared navigation and footer components.
- Responsive desktop and mobile layouts.

## Technology Stack

- **Framework:** Next.js
- **Frontend:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Code Quality:** ESLint and TypeScript
- **Version Control:** Git and GitHub

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/calebtolorunleke/joks_clothing.git
cd joks_clothing
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command            | Description                      |
| ------------------ | -------------------------------- |
| `npm run dev`      | Start the development server     |
| `npm run build`    | Build the production application |
| `npm run start`    | Start the production server      |
| `npm run lint`     | Run ESLint                       |
| `npx tsc --noEmit` | Run TypeScript validation        |

## Project Structure

```text
joks_clothing/
├── app/
│   ├── bag/
│   ├── shop/
│   │   └── [slug]/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── bag/
│   ├── layout/
│   └── shop/
├── context/
│   └── CartContext.tsx
├── public/
├── package.json
├── package-lock.json
├── next.config.ts
└── tsconfig.json
```

## Project Status

**Core storefront implemented.**

The homepage, ready-to-wear shopping experience, product detail pages, and shopping bag are implemented.

The current shopping flow supports product enquiries and quotation requests rather than a conventional online checkout.

Further improvements, production preparation, and deployment will continue as the project evolves.

## Repository

[GitHub – JOKS CLOTHING](https://github.com/calebtolorunleke/joks_clothing)

---

**JOKS CLOTHING**

_Premium contemporary fashion._
