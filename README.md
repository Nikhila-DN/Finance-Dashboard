# 📊 FinDash – Finance Dashboard UI

FinDash is a clean, interactive, and role-based financial management dashboard. It allows users to track their balance, visualize spending patterns, and manage transactions with a seamless Dark/Light mode experience.

---

## 🚀 Key Features

### 1. Dashboard Overview
* **Live Summary:** Real-time tracking of Total Balance, Income, and Expenses.
* **Balance Trend:** A dynamic **Line Chart** visualizing transaction history.
* **Spending Breakdown:** An interactive **Pie Chart** with category labels and percentages.

### 2. Transaction Management
* **Advanced Filtering:** Search by category or filter by transaction type (Income/Expense) via a dedicated dropdown.
* **CRUD Operations:** Admin users can **Add**, **Edit**, and **Delete** records instantly.
* **Responsive Table:** Mobile-friendly data display with hover actions for management.

### 3. Role-Based UI (RBAC Simulation)
* **Admin Role:** Full management access. Can add, edit, or delete data.
* **Viewer Role:** Read-only access. Management buttons and action columns are automatically hidden.
* **Toggle System:** A sidebar switcher allows for instant demonstration of UI changes between roles.

### 4. UI/UX Excellence
* **Theme Engine:** Smooth transition between **Light and Dark modes** affecting all components, including charts.
* **Responsive Design:** Fully adaptive layout using Tailwind's grid and flexbox systems.
* **Modern Aesthetics:** Built with a "Bento-box" style layout using soft shadows and rounded corners.

---

## 🛠 Technical Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS v4 (using the `@tailwindcss/vite` plugin)
* **Charts:** Recharts (Declarative Charting Library)
* **Icons:** Lucide React
* **State Management:** React Hooks (`useState`, `useMemo`, `useEffect`)

---

## 📥 Installation & Setup
Clone the project:
- git clone [repository-link]
- cd finance-dashboard

Install dependencies:
- npm install

Run the development server:
- npm run dev

Access the Dashboard:
Open your browser to http://localhost:5173

---

## 📁 File Structure

```text
src/
├── data/
│   └── mockData.js          # Pre-defined transaction data
├── components/
│   ├── Charts.jsx           # Line and Pie chart logic
│   ├── StatCard.jsx         # Summary metric cards
│   └── TransactionTable.jsx # Table with search, filter, and CRUD
├── App.jsx                  # Main logic, theme toggle, and state
├── index.css                # Tailwind v4 imports & custom variants
└── vite.config.js           # Tailwind v4 plugin configuration

---