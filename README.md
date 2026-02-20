# 💰 SecureBank - React Native Banking App

A production-grade mobile banking application built with **React Native**, demonstrating enterprise-level architecture, accessibility compliance, comprehensive testing, and CI/CD automation.

> Built by a Senior Mobile Developer with 8+ years of experience building customer-facing financial applications at Fortune 500 companies.

---

## 📱 Features

- **Account Dashboard** — View balances, recent transactions, and account summaries
- **Fund Transfers** — Wire transfers, internal transfers with real-time validation
- **Transaction History** — Searchable, filterable transaction list with infinite scroll
- **Bill Pay** — Schedule and manage bill payments
- **Push Notifications** — Real-time alerts for transactions and security events
- **Biometric Auth** — Face ID / Touch ID integration for secure login
- **Dark Mode** — Full theme support with system preference detection

## 🏗️ Architecture

```
src/
├── api/                  # API layer with Axios interceptors
│   ├── client.ts         # Base API client with retry logic
│   ├── auth.ts           # Authentication endpoints
│   ├── accounts.ts       # Account-related endpoints
│   └── transactions.ts   # Transaction endpoints
├── components/           # Reusable UI components
│   ├── common/           # Buttons, Inputs, Cards, Modals
│   ├── accounts/         # Account-specific components
│   └── transactions/     # Transaction-specific components
├── screens/              # Screen-level components
│   ├── Auth/             # Login, Registration, Biometrics
│   ├── Dashboard/        # Home dashboard
│   ├── Transfers/        # Fund transfer flows
│   ├── Transactions/     # Transaction history
│   └── Settings/         # App settings & preferences
├── navigation/           # React Navigation setup
│   ├── AppNavigator.tsx  # Main navigation stack
│   ├── AuthNavigator.tsx # Auth flow navigation
│   └── TabNavigator.tsx  # Bottom tab navigation
├── store/                # Redux Toolkit state management
│   ├── slices/           # Feature-based Redux slices
│   ├── middleware/       # Custom middleware (logging, analytics)
│   └── store.ts          # Store configuration
├── hooks/                # Custom React hooks
├── utils/                # Utility functions & helpers
├── theme/                # Theming (colors, typography, spacing)
├── constants/            # App-wide constants
├── types/                # TypeScript type definitions
└── services/             # Business logic services
    ├── analytics/        # Firebase Analytics integration
    ├── accessibility/    # a11y helpers and utilities
    └── biometrics/       # Biometric authentication service
```

## 🧪 Testing Strategy

| Layer | Tool | Coverage Target |
|-------|------|----------------|
| Unit Tests | Jest + React Native Testing Library | 80%+ |
| Component Tests | React Native Testing Library | Key UI flows |
| E2E Tests | Detox | Critical user journeys |
| API Contract Tests | PACT | All API integrations |
| Accessibility | jest-axe + manual audit | WCAG 2.1 AA |

### Running Tests

```bash
# Unit & Component tests
yarn test

# Unit tests with coverage
yarn test:coverage

# E2E tests (iOS)
yarn e2e:ios

# E2E tests (Android)
yarn e2e:android

# Accessibility audit
yarn test:a11y
```

## ♿ Accessibility (WCAG 2.1 AA)

This app is built with accessibility as a **first-class citizen**:

- All interactive elements have proper `accessibilityLabel` and `accessibilityRole`
- Screen reader announcements for dynamic content changes
- Minimum touch target size of 44x44 points
- Color contrast ratios meet AA standards (4.5:1 for text)
- Focus management for modal dialogs and navigation
- Support for Dynamic Type / font scaling
- Reduced motion support for users with vestibular disorders

## 📊 Analytics (Firebase)

Integrated Firebase Analytics tracking for:

- Screen views and navigation events
- User interactions (button taps, form submissions)
- Transaction flow completion and drop-off rates
- Error tracking and crash reporting
- Custom events for business KPIs

## 🚀 CI/CD Pipeline (GitHub Actions)

| Workflow | Trigger | Actions |
|----------|---------|---------|
| `ci.yml` | Every PR | Lint → Type Check → Unit Tests → Build |
| `e2e.yml` | PR to `main` | Detox E2E tests on iOS & Android simulators |
| `deploy-staging.yml` | Merge to `develop` | Build → Deploy to Firebase App Distribution |
| `deploy-production.yml` | Merge to `main` | Build → Deploy to App Store Connect & Play Console |

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React Native 0.73 |
| Language | TypeScript |
| Navigation | React Navigation 6 |
| State Management | Redux Toolkit + RTK Query |
| Styling | StyleSheet + Custom Theme System |
| Testing | Jest, RNTL, Detox, PACT |
| Analytics | Firebase Analytics |
| CI/CD | GitHub Actions |
| Code Quality | ESLint, Prettier, Husky |

## 🏃 Getting Started

### Prerequisites

- Node.js 18+
- Yarn
- Xcode 15+ (iOS)
- Android Studio (Android)
- CocoaPods

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/securebank-app.git
cd securebank-app

# Install dependencies
yarn install

# Install iOS pods
cd ios && pod install && cd ..

# Start Metro bundler
yarn start

# Run on iOS
yarn ios

# Run on Android
yarn android
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

> **Note:** This is a portfolio demonstration project. It uses mock API responses and does not connect to real banking services.
