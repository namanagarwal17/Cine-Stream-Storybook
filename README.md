# Cine-Stream - Storybook Design System

**Sprint 12 | Component Driven Development & Design Systems**

Cine-Stream is a movie discovery application built with Next.js and React. In Sprint 12, Storybook was integrated to develop, preview, document, and test reusable UI components independently from the main application.

The goal was to establish a component-driven development workflow and maintain a consistent user interface.

## Overview

Storybook provides an isolated environment where individual UI components can be developed and viewed without running the complete application.

This project integrates Storybook with three reusable Cine-Stream components:

- **MovieCard** – Displays movie information, poster, rating, and favorite functionality.
- **Navbar** – Provides application navigation, search, favorites count, and theme controls.
- **FilterSidebar** – Provides category and price filters for browsing movies.

## Features

### 1. Component Isolation

- Develop and preview components independently.
- Test different component states without navigating through the complete application.
- Maintain reusable UI components.

### 2. Stories and Variants

- MovieCard: Default, Favorited, NoPoster, LongTitle, LightTheme.
- Navbar: Default, PopulatedSearchAndFavorites, FavoritesActive, LightTheme.
- FilterSidebar: Default, ActiveFilters, EmptyResults, LightTheme.

A total of **13 stories** are available.

### 3. Args and Controls

Storybook Controls allow component properties to be changed interactively.

Examples:

- Change movie title, rating, poster, and favorite state.
- Modify Navbar search query and favorites count.
- Change FilterSidebar category and price values.

### 4. Light and Dark Themes

- Global Storybook theme toolbar.
- Light and dark theme previews.
- Component-specific theme variants.
- Existing application CSS variables are reused.

### 5. Redux Integration

Components that depend on Redux are rendered using isolated Redux store instances in Storybook.

This prevents Storybook component previews from depending on the main application's running Redux state.

### 6. Documentation and Static Build

- Storybook Autodocs for component documentation.
- Static Storybook generation using `build-storybook`.
- Deployment configuration for hosting the static Storybook output.

## Tech Stack

- Next.js 15
- React
- JavaScript
- Redux Toolkit
- Storybook 11
- Jest
- React Testing Library
- CSS
- OMDb API
- Vercel

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/namanagarwal17/Cine-Stream-Storybook.git
cd Cine-Stream-Storybook
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_OMDB_API_KEY=your_omdb_api_key
NEXT_PUBLIC_OMDB_BASE_URL=https://www.omdbapi.com
```

Replace the API key placeholder with your own OMDb API key.

Never commit `.env.local` or expose API keys publicly.

## Available Commands

### Run Next.js application

```bash
npm run dev
```

Open `http://localhost:3000`.

### Run Storybook

```bash
npm run storybook
```

Open `http://localhost:6006`.

### Run Tests

```bash
npm test -- --watchAll=false
```

### Run ESLint

```bash
npm run lint
```

### Build Next.js application

```bash
npm run build
```

### Generate Static Storybook

```bash
npm run build-storybook
```

The generated static Storybook is available inside:

```text
storybook-static/
```

## Project Structure

```text
Cine-Stream-Storybook/
│
├── .storybook/
│   ├── main.mjs
│   └── preview.jsx
│
├── src/
│   ├── app/
│   ├── components/
│   └── ...
│
├── public/
├── storybook-static/
│
├── package.json
├── vercel.json
├── README.md
└── Prompts.md
```

*The structure above highlights the important project directories; individual files may vary.*

## Deployment

Storybook is configured for static deployment using Vercel.

- Build command: `npm run build-storybook`
- Output directory: `storybook-static`
- Configuration: `vercel.json`

**Live Storybook:** Add the deployed Vercel URL here after deployment.

## Learning Outcomes

Through this sprint, I learned:

- Component Driven Development.
- Storybook setup and configuration with Next.js.
- Creating stories for reusable React components.
- Using Args and Controls for interactive component previews.
- Implementing Light and Dark theme previews.
- Integrating Redux-dependent components into isolated environments.
- Generating and preparing static Storybook builds for deployment.

---

**Sprint 12 — Component Driven Development & Design Systems**
