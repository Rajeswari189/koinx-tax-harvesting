# KoinX Tax Loss Harvesting Tool

## Overview

This project is a React-based Tax Loss Harvesting application built as part of the KoinX Frontend Intern Assignment.

The application allows users to:

* View Pre-Harvesting Capital Gains
* View After-Harvesting Capital Gains
* View Crypto Holdings
* Select holdings for tax-loss harvesting
* Calculate updated gains dynamically
* Simulate API responses using mock JSON data

## Tech Stack

* React.js
* Vite
* JavaScript
* CSS

## Features

### Pre Harvesting Card

Displays:

* Short-Term Profits
* Short-Term Losses
* Long-Term Profits
* Long-Term Losses
* Net Capital Gains
* Realised Capital Gains

### After Harvesting Card

Updates dynamically when holdings are selected.

Displays:

* Updated Profits
* Updated Losses
* Updated Net Capital Gains
* Effective Capital Gains

### Holdings Table

Displays:

* Asset Name
* Holdings
* Current Price
* Short-Term Gain/Loss
* Long-Term Gain/Loss
* Amount To Sell
* Selection Checkbox

## Project Structure

```text
src/
│
├── components/
│   ├── CapitalGainsCard.jsx
│   ├── HoldingsTable.jsx
│   └── HoldingRow.jsx
│
├── data/
│   ├── holdings.json
│   └── capitalGains.json
│
├── App.jsx
├── main.jsx
└── App.css
```

## Setup Instructions

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

## Mock APIs

The project uses local JSON files to simulate API responses:

* holdings.json
* capitalGains.json

## Assumptions

* APIs are mocked using local JSON files.
* Tax calculations are performed on the client side.
* Checkbox selection updates the After Harvesting card.

## Screenshots

Add screenshots of:

1. Home Screen
2. Pre Harvesting Card
3. After Harvesting Card
4. Holdings Table

## Deployment

The project can be deployed using:

* Vercel
* Netlify

## Author

Rajeswari
