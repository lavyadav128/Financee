# Finance Dashboard (FAANG-Level Assignment)

A modern, responsive **Finance Dashboard Web App** built using **React, Zustand, Material UI, and Recharts**.
This application allows users to track income, expenses, and financial insights with a clean and professional UI.

---

##  Live Demo

 [(Add your deployed link here — e.g., Vercel)](https://financee-3wv6.onrender.com)

---

##  Features

###  Transaction Management

* Add new transactions
* Edit existing transactions
* Delete transactions
* Categorize transactions (Food, Travel, etc.)
* Track date, amount, and type (Income/Expense)

---

###  Dashboard Overview

* Total Balance
* Total Income
* Total Expenses
* Clean summary cards with color indicators

---

###  Data Visualization

* Time-based trend (Line Chart)
* Category-wise distribution (Pie Chart)
* Monthly grouping (Bar Chart)

---

###  Role-Based Access

* **Viewer Mode**

  * Can only view data
* **Admin Mode**

  * Can add, edit, delete transactions

---

###  Insights

* Highest spending category
* Smart financial summary

---

###  Dark Mode

* Toggle between Light and Dark themes
* Fully responsive and readable UI

---

###  Export Data

* Export transactions as CSV file

---

###  Responsive Design

* Fully mobile-friendly
* Works across devices (mobile, tablet, desktop)

---

##  Tech Stack

* **Frontend:** React.js
* **UI Framework:** Material UI (MUI)
* **State Management:** Zustand
* **Charts:** Recharts
* **CSV Export:** PapaParse
* **Styling:** Tailwind (CDN) + MUI

---

##  Project Structure

```
src/
│
├── components/
│   ├── Header.js
│   ├── Sidebar.js
│   ├── TransactionForm.js
│   ├── TransactionList.js
│   ├── Charts.js
│   ├── Insights.js
│
├── store/
│   └── useStore.js
│
├── utils/
│   └── exportCSV.js
│
├── App.js
└── index.js
```

---

##  Installation & Setup

###  Clone the repository

```bash
git clone https://github.com/lavyadav128/Financee.git
cd frontend
```

###  Install dependencies

```bash
npm install
```

### 3️ Run the project

```bash
npm start
```

---

##  Key Highlights

* Clean and professional UI (Material UI)
* Real-world dashboard design (like fintech apps)
* Optimized state management using Zustand
* Modular and scalable code structure
* Mobile-first responsive design

---

##  Future Enhancements

* Authentication system (Login/Signup)
* Backend integration (Node.js + MongoDB)
* Advanced analytics
* Budget tracking system
* Notifications & alerts

---

##  Author

**Lav Kumar Yadav**

---

##  Feedback

If you like this project, feel free to give it a ⭐
and share your feedback!

---
