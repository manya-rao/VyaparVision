# VyaparVision 💼📊
### AI-Powered Financial Assistant for MSMEs

VyaparVision is a financial management platform designed to help Micro, Small, and Medium Enterprises (MSMEs) understand their business finances, track transactions, monitor cash flow, and make smarter financial decisions.

## 🚀 Features

- **Business Dashboard** — View revenue, expenses, and net cash flow.
- **Transaction Management** — Track business income and expenses.
- **Cash Flow Visualization** — View financial activity through charts.
- **Smart Financial Insights** — Explore financial summaries and recommendations.
- **Invoice Management** — Planned functionality for invoice creation and payment tracking.
- **Responsive Interface** — Access the dashboard across different screen sizes.

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Programming Language:** JavaScript
- **Styling:** CSS
- **Icons:** Lucide React
- **Routing:** React Router
- **Backend and Database:** Supabase integration planned
- **Version Control:** Git and GitHub

## 📂 Project Structure

```text
VyaparVision/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── Auth.jsx
│   ├── Auth.css
│   ├── Dashboard.jsx
│   ├── index.css
│   ├── main.jsx
│   └── supabase.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## ⚙️ Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/VyaparVision.git
   ```

2. Navigate to the project directory:

   ```bash
   cd VyaparVision
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 🔐 Environment Variables

Supabase configuration may be required when the backend integration is enabled.

Create a `.env` file in the project root and configure the required public project URL and publishable key according to your `src/supabase.js` setup.

**Never commit API secrets, service-role keys, passwords, or your `.env` file to GitHub.**

## 🗺️ Project Roadmap

- [x] Initial React dashboard
- [x] Financial summary cards
- [x] Cash flow visualization
- [x] Responsive dashboard styling
- [ ] Complete transaction CRUD operations
- [ ] Supabase database integration
- [ ] Secure user authentication
- [ ] Invoice creation and payment tracking
- [ ] AI-powered financial analysis
- [ ] Business financial reports

## ⚠️ Current Status

VyaparVision is under active development. The current dashboard uses sample financial data, and some backend features are still being developed. Financial figures and insights shown in the demo should not be treated as real business records or financial advice.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## 📄 License

A license has not yet been selected for this project.

---

**VyaparVision** — Helping businesses see their finances more clearly.
