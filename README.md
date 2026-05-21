# Fashion E-Commerce App

A full-featured mobile shopping app built with React Native and Expo. Covers the complete user journey — onboarding, auth, product browsing, cart, wishlist, checkout, and profile management — with a luxury navy + gold design theme.

## Tech Stack

- **React Native** + **Expo SDK 55**
- **Expo Router** — file-based navigation
- **NativeWind v4** — Tailwind CSS for React Native
- **TypeScript**
- **AsyncStorage** — local auth and cart persistence
- **React Context API** — global cart and wishlist state

## Features

- Onboarding flow with slide carousel
- Auth flow: Sign up → Profile setup → Location → Home
- Demo login (tap-to-fill credentials on the login screen)
- Product catalog with live search and category filter
- Product detail screen with size selector
- Cart with quantity controls and order total
- Checkout with address fields and payment method selector (Card / M-Pesa / COD)
- Wishlist with heart toggle on every product card
- Order history screen
- AI chat tab
- Profile screen with logout

## Project Structure

```
Fashion-mobile-app/
├── app/
│   ├── (auth)/          # Login, signup, OTP, new password
│   ├── (onboarding)/    # Carousel onboarding + welcome screen
│   ├── (setup)/         # Profile setup + location screens
│   ├── (tabs)/          # Main tabs: Explore, Orders, Wishlist, Chat, Profile
│   ├── product/[id].tsx # Product detail (dynamic route)
│   ├── cart.tsx
│   ├── checkout.tsx
│   └── _layout.tsx
├── components/          # Shared UI components
├── constants/           # Theme tokens and colors
├── context/             # AppContext (cart + wishlist)
├── utils/               # Product data and helpers
├── global.css           # NativeWind base styles
├── tailwind.config.js
└── babel.config.js
```

## Getting Started

### Prerequisites

- Node.js v18+
- Expo CLI — `npm install -g expo-cli`
- iOS Simulator or Android Emulator (or Expo Go on device)

### Install

```bash
git clone https://github.com/rambabu-143/ecommerce.git
cd ecommerce
npm install --legacy-peer-deps
npx expo start
```

### Demo Credentials

The app ships with a hardcoded demo account for testing:

| Field    | Value              |
|----------|--------------------|
| Email    | demo@fashion.com   |
| Password | fashion123         |
| OTP      | 1234               |

Tap the hint box on the login screen to auto-fill.

## Customization

- **Colors** — edit `tailwind.config.js` (navy / gold / cream tokens) and `constants/theme.ts`
- **Products** — update the `products` array in `utils/index.ts`
- **Navigation** — routes live in `app/` following expo-router file conventions

## License

MIT
