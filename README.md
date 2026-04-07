# Finance Dashboard

A professional, responsive React-based finance dashboard demonstrating clean component architecture, role-based controls, and an advanced graphical user interface.

## 🛠️ Built With

- **Vite + React (19)**: Selected for its blazingly fast Hot Module Replacement (HMR) and optimized build times.
- **Tailwind CSS (3.x)**: Used for precise UI architecture including fluid gradients and premium "Glassmorphism" effects without needing cumbersome separate stylesheet bindings.
- **React Context API**: Used strategically as the state-management system. It enables safe propagation of the `role` and `transactions` list globally, preventing extreme prop-drilling without overengineering the app with Redux.
- **Recharts**: Beautiful, declarative SVG charts built for React.
- **Lucide-React**: Sharp and lightweight SVGs for a modern "Fintech" visual approach.

## 🚀 Features

- **Role-Based Access Control**: Toggle between "Admin" and "Viewer" using the role switch in the header.
  - **Viewers** can spectate data and use filters.
  - **Admins** have full CRUD (Create, Read, Update, Delete) capability on transactions.
- **Data Visualization**:
  - Dynamically calculates rolling Account Balance Trends over the past 30 days via an interactive `AreaChart`.
  - Parses categorized expenditures through a `PieChart`.
- **Advanced Filtering & Sorting**: Sort transaction grids dynamically by specific column headers horizontally (Amount or Date), search through descriptions, or isolate expense/income types.
- **State Persistence**: Transactions automatically save and mount from browser `localStorage` ensuring seamless UX across refreshes.
- **Robust Empty States**: Integrated fallback graphics guiding users when queries return null results rather than stranding them in ambiguous white-spaced grids.

## 💻 Running the App Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.
