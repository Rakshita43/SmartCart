# SmartCart – Mobile Shopping Cart & Discount Management System

A React Native mobile app for managing a shopping cart, applying percentage-based discounts, and viewing a real-time breakdown of subtotal, savings, and final payable amount.

## Features

- Add products manually with name, price, and quantity (with validation)
- Quick-add a few sample products for fast demoing
- Increase, decrease, or remove cart items
- Automatic subtotal and total-quantity calculation
- Percentage-based discount with savings visualization ("You Saved ₹X")
- Final payable amount, always recalculated instantly
- Empty-cart state with a clear message
- Currency formatted in Indian Rupees (e.g. ₹5,000.00)
- Cart and discount persist across app restarts (local device storage)
- Input validation for empty names, negative prices, invalid quantities, and out-of-range discounts

## Technology Stack

- **React Native** (0.81) and **Expo SDK 54** — cross-platform mobile framework and tooling
- **Expo Router** — file-based navigation
- **TypeScript** — static typing across the codebase
- **React Native StyleSheet** — styling, no external UI library
- **@react-native-async-storage/async-storage** — local persistence
- **Jest + jest-expo** — unit testing for calculation and validation logic
- **Git / GitHub** — version control

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) and npm
- [Git](https://git-scm.com/)
- The [Expo Go](https://expo.dev/go) app on your phone (easiest way to run it), **or** Android Studio / Xcode if you want to use an emulator/simulator

## Setup and Run Instructions

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/SmartCart2004.git
cd SmartCart2004

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

Once the server starts, you have a few options:

- Scan the QR code shown in the terminal with the Expo Go app (Android) or the Camera app (iOS) to open it on your phone
- Press `a` to launch it in a connected Android emulator
- Press `i` to launch it in the iOS simulator (macOS only)
- Press `w` to open it in a web browser

To run the unit tests:

```bash
npm test
```

## Project Structure

```
SmartCart2004/
├── app/
│   └── (tabs)/
│       └── index.tsx          # Main SmartCart screen
├── components/
│   └── cart/
│       ├── product-form.tsx
│       ├── quick-add-row.tsx
│       ├── cart-item-card.tsx
│       ├── cart-list.tsx
│       ├── empty-cart.tsx
│       ├── quantity-stepper.tsx
│       ├── cart-summary-card.tsx
│       ├── discount-card.tsx
│       └── order-summary-card.tsx
├── hooks/
│   └── use-cart.ts            # Cart state, calculations wiring, and persistence
├── constants/
│   ├── cart-colors.ts
│   └── sample-products.ts
├── types/
│   └── cart.ts
└── utils/
    ├── currency.ts
    ├── calculations.ts
    ├── validation.ts
    └── __tests__/
        └── calculations.test.ts
```

## Assumptions Made During Development

- The app assumes a single, anonymous user per device — there is no login or user account system.
- All data (cart items and discount) is stored locally on the device via AsyncStorage; there is no backend server or database, so data does not sync across devices.
- Currency is fixed to Indian Rupees (INR); multi-currency support was out of scope.
- The discount percentage applies to the entire cart subtotal, not to individual line items.
- Quantities are treated as whole numbers; fractional quantities (e.g. for weight-based products) are not supported in this version.
- Product names are not required to be unique — adding the same name twice creates two separate cart entries rather than merging quantities, since the requirements treat each "add" as a distinct line item.
- The "Quick Add" sample products are static placeholder data for demo convenience, not a real product catalog or API — manual entry remains the primary way to add products, per the original requirements.
