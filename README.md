# ⚙️ Payment API

The core backend orchestration layer for the Global Micro-Remittance Bridge. Built with NestJS and PostgreSQL.

## 🚀 Features
- **Merchant Onboarding:** API for SME registration and KYC management.
- **Payment Orchestration:** Manages the lifecycle of payments from initiation to settlement.
- **Stellar Integration:** Direct communication with the Stellar network for fund transfers.
- **Anchor Management:** Dynamic routing to the best fiat on/off ramps.
- **Notification System:** Automated alerts via Email, SMS, and Webhooks.

## 🛠️ Tech Stack
- **Framework:** NestJS
- **ORM:** Prisma (PostgreSQL)
- **Blockchain:** `stellar-sdk`
- **Cache/Queue:** Redis, BullMQ
- **Auth:** JWT / Passport

## 🚦 Getting Started

### Installation
```bash
npm install
```

### Environment Setup
Copy `.env.example` to `.env` and fill in:
- `DATABASE_URL`
- `JWT_SECRET`
- `STELLAR_SECRET`

### Running the App
```bash
npm run start:dev
```

## 🛣️ API Endpoints
- `POST /merchants/onboard` - Register a new SME.
- `POST /payments/create` - Initiate a remittance.
- `POST /payments/transfer` - Trigger the Stellar transfer.
- `GET /anchors/quote` - Get the best FX rate.
