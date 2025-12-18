# Sheets Spoof - Fun Edition 🎲

A playful spoof of Google Sheets with intentionally buggy calculations! This is a fun web application that looks similar to Google Sheets but with a 10x10 grid and calculations that sometimes give wrong results.

## Features

- 📊 **10x10 Grid**: Limited to 10 rows and 10 columns
- 🎲 **Fun Calculations**: Formulas sometimes return incorrect results (30% chance of random errors)
- 📝 **Cell Editing**: Click on any cell to edit
- 🔢 **Formula Support**: Enter formulas starting with `=` (e.g., `=A1+B2`)
- ⌨️ **Keyboard Navigation**: Use arrow keys to navigate between cells
- 🎨 **Google Sheets-like UI**: Similar appearance to the original

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Build

```bash
npm run build
```

## How It Works

### Cell Values
- Enter any text or number directly into a cell
- Click on a cell to edit it

### Formulas
- Start with `=` to create a formula
- Reference other cells using column letters and row numbers (e.g., `A1`, `B2`)
- Examples:
  - `=A1+B2` - Adds values from A1 and B2
  - `=A1*5` - Multiplies A1 by 5
  - `=10+20` - Simple calculation

### Fun Bugs
- 30% chance of adding a random number to your calculation
- 30% chance of subtracting a random number
- 40% chance of returning a slightly wrong result
- All designed to be entertaining, not frustrating!

## Tech Stack

- React 18
- Vite
- CSS3

## Project Structure

```
ProjectSpoof/
├── src/
│   ├── components/
│   │   ├── Spreadsheet.jsx
│   │   └── Spreadsheet.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Notes

This is a fun, educational project. The calculation errors are intentional and designed to be entertaining. Don't use this for actual calculations! 😄

