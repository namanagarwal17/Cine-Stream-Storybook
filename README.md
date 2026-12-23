# Sprint 11 – The Professional Standard
### Unit & Component Testing with Jest and React Testing Library

Sprint 11 focuses on Quality Assurance (QA) automation by introducing Jest and React Testing Library into the existing Cine-Stream Next.js application.

The objective is to verify component rendering, user interactions, Redux integration, and asynchronous application behavior through automated tests.

## Tech Stack

- Next.js 15
- React
- JavaScript
- Redux Toolkit
- Jest
- React Testing Library
- @testing-library/user-event
- @testing-library/jest-dom
- jest-environment-jsdom
- OMDb API

## Features & Implementation

### Phase 1 – Environment Configuration & Unit Testing
- Configured Jest using `next/jest`.
- Configured jsdom as the browser testing environment.
- Integrated React Testing Library and jest-dom.
- Created component test suites for MovieCard, Navbar, and Search & Filters.
- Verified component rendering, props, movie information, and navigation elements.

### Phase 2 – Interaction & Event Testing
- Tested search input interactions using userEvent.
- Tested favorite functionality using a real Redux store.
- Verified Redux state updates after user interactions.
- Tested theme switching between light and dark modes.
- Tested category filtering and reset functionality.
- Verified favorite button behavior in movie details.

### Phase 3 – API Mocking & Coverage
- Mocked network requests to avoid dependency on the live OMDb API during tests.
- Tested asynchronous loading, successful responses, and API error handling.
- Generated Jest coverage reports.
- Evaluated coverage against the required 70% target.

## Testing Commands

Run all tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm test -- --coverage
```

Run lint:

```bash
npm run lint
```

Build production application:

```bash
npm run build
```

## Project Structure

```text
Sprint-11/
├── src/
│   ├── app/
│   └── components/
├── tests/
│   ├── MovieCard.test.jsx
│   ├── Navbar.test.jsx
│   └── SearchAndFilters.test.jsx
├── jest.config.js
├── jest.setup.js
├── package.json
├── README.md
└── Prompts.md
```

*The structure above highlights the main testing-related files; additional application files may exist.*

## Running Locally

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` and configure the required OMDb environment variables:

```env
NEXT_PUBLIC_OMDB_API_KEY=your_api_key
NEXT_PUBLIC_OMDB_BASE_URL=https://www.omdbapi.com
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Learning Outcomes

- Understanding automated testing in React and Next.js.
- Configuring Jest and jsdom.
- Writing unit and component tests.
- Simulating user interactions.
- Testing Redux-connected components.
- Mocking asynchronous API requests.
- Understanding test coverage and regression prevention.

## Objective

Build confidence in application reliability by validating UI components, application state, and user interactions through automated testing.