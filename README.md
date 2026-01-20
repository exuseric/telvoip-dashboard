# Telvoip Dashboard

A modern, responsive invoice management dashboard built with Next.js, designed to streamline billing, client management, and payment tracking.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Form Handling:** React Hook Form + [Zod](https://zod.dev/)
- **Tables:** [TanStack Table](https://tanstack.com/table/v8)
- **Charts:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 📂 Project Structure

This project follows a **Feature-based Architecture**, organizing code by domain rather than just technical role.

```
├── app/                  # Next.js App Router pages and layouts
├── components/
│   ├── features/         # Self-contained feature modules
│   │   ├── create-invoice/       # Invoice creation logic & forms
│   │   ├── edit-invoice-modal/   # Invoice editing functionality
│   │   ├── invoice-summary-table/# Main data grid with filtering
│   │   ├── payments-summary-card/# KPI cards for financial overview
│   │   └── ...
│   ├── shared/           # Domain-specific reusable components (e.g., Currency formatting)
│   └── ui/               # Generic UI primitives (Buttons, Inputs, Dialogs)
├── stores/               # Global Zustand stores (Client, Invoice state)
├── types/                # TypeScript interfaces and types
├── data/                 # Mock data for development
└── lib/                  # Utility functions
```

## ✨ Key Features

### 1. Invoice Management
- **Summary Table:** A powerful data grid featuring search, column filtering, and pagination.
- **Create Invoice:** A slide-out sheet (`Sheet`) form with Zod validation for creating new invoices.
- **Edit Invoice:** Modal dialog for modifying existing records.
- **Status Tracking:** Visual indicators for Paid, Pending, Unpaid, and Overdue statuses.

### 2. Dashboard Analytics
- **Payments Summary:** Quick-view cards displaying Total Revenue, Average Invoice Value, etc.
- **Inventory Sync:** Context provider for synchronizing inventory states across the UI.

### 3. User Interface
- **Responsive Sidebar:** Collapsible app navigation.
- **Dark/Light Mode Support:** (Supported via Tailwind class strategy).
- **Interactive Elements:** Dropdowns, Tooltips, and dynamic Avatars.

## 🛠️ State Management

Global state is managed via **Zustand** stores located in `/stores`:
- **`invoice-store.ts`**: Manages the list of invoices, active selection, and modal visibility states.
- **`client-store.ts`**: Manages client data.
- **`create-invoice-store.ts`**: Handles temporary state for the creation wizard.

## 🏃‍♂️ Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the app:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Data Models

Core types are defined in `types/index.ts`:

- **Invoice**: Contains details like `invoiceNumber`, `amount`, `status`, `paymentMethod`, and linked `Client`.
- **Client**: Represents customer data including `id`, `name`, `email`, and `status`.

---
