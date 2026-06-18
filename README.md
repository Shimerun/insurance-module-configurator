# Insurance Module Configurator

A production-ready single-page React application for selecting and configuring insurance modules.

## Features

- Four configurable insurance modules: Bike, Jewelry, Electronics, Sports Equipment
- Range sliders for coverage selection within valid bounds
- Live price calculation using `coverage × risk`
- Add multiple module instances to a shopping cart
- Remove individual cart items and view total price

## Prerequisites

- Node.js 18 or newer
- npm 10 or newer

## Installation

```bash
npm install
```

## Commands

- `npm install` — install project dependencies
- `npm run dev` — start the development server
- `npm run build` — build the production bundle
- `npm run lint` — run ESLint on the source files
- `npm run test` — run unit tests with Vitest
- `npm run test:e2e` — run Playwright end-to-end tests

## New Features

- Duplicate module warning with confirm/cancel action
- Mobile cart drawer with bottom bar and overlay
- Animated cart item count badge on item add
- Clear all cart button with confirmation
- Empty cart illustration state
- Coverage validation for zero values on Bike and Sports Equipment
- Inline CSS tooltip for risk information
- Dark mode toggle persisted in localStorage
- Cart persisted in localStorage using `insurance-cart`
- `useCart` refactored to `useReducer` for predictable state transitions

## Architecture

- `src/components/ModuleCard` — module card UI and add-to-cart warnings
- `src/components/CoverageSlider` — slider with validation state
- `src/components/Cart` — responsive cart UI and drawer
- `src/hooks/useCart.ts` — reducer-based cart state management and persistence
- `src/constants/modules.ts` — insurance module definitions
- `src/utils/pricing.ts` — price and currency utilities
- `src/types/index.ts` — shared data interfaces
- `src/App.tsx` — theme, cart integration, and module list rendering

## Screenshot

![Screenshot placeholder](./screenshot.png)
