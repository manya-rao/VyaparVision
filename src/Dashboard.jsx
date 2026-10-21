import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  ArrowLeftRight,
  FileText,
  ChartNoAxesCombined,
  Bell,
  Search,
  Plus,
  TrendingUp,
  TrendingDown,
  Wallet,
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Clock,
  CircleDollarSign
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [menuOpen, setMenuOpen] = useState(false)
  
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('vyaparvision_transactions')
      if (saved !== null) return JSON.parse(saved)
    } catch {
      // Recover safely if stored data is invalid.
    }

    return [
      { id: 1, name: 'Retail sales', amount: 28500, type: 'income', date: new Date().toISOString().slice(0, 10), category: 'Sales' },
      { id: 2, name: 'Supplier payment', amount: 8400, type: 'expense', date: new Date().toISOString().slice(0, 10), category: 'Supplies' },
      { id: 3, name: 'Online order', amount: 12750, type: 'income', date: new Date().toISOString().slice(0, 10), category: 'Sales' },
      { id: 4, name: 'Store utilities', amount: 3200, type: 'expense', date: new Date().toISOString().slice(0, 10), category: 'Utilities' },
    ]
  })

  const [showTransactionForm, setShowTransactionForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [transactionName, setTransactionName] = useState('')
  const [transactionAmount, setTransactionAmount] = useState('')
  const [transactionType, setTransactionType] = useState('income')
  const [transactionCategory, setTransactionCategory] = useState('Sales')
  const [transactionDate, setTransactionDate] = useState(
    new Date().toISOString().slice(0, 10)
  )
  const [transactionError, setTransactionError] = useState('')

  useEffect(() => {
    localStorage.setItem(
      'vyaparvision_transactions',
      JSON.stringify(transactions)
    )
  }, [transactions])

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const netCashFlow = totalIncome - totalExpenses
  
const recentTransactions = [...transactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 4)

const last7Days = Array.from({ length: 7 }, (_, index) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - (6 - index))

  const key = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

  const dayTransactions = transactions.filter((t) => t.date === key)

  return {
    key,
    label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
    income: dayTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    expense: dayTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  }
})

const chartMaximum = Math.max(
  ...last7Days.flatMap((day) => [day.income, day.expense]),
  1
)


  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(amount)

  function openTransactionForm(transaction = null) {
    setEditingId(transaction?.id ?? null)
    setTransactionName(transaction?.name ?? '')
    setTransactionAmount(
      transaction ? String(transaction.amount) : ''
    )
    setTransactionType(transaction?.type ?? 'income')
    setTransactionCategory(transaction?.category ?? 'Sales')
    setTransactionDate(
      transaction?.date ?? new Date().toISOString().slice(0, 10)
    )
    setTransactionError('')
    setShowTransactionForm(true)
  }

  function saveTransaction(e) {
    e.preventDefault()

    const amount = Number(transactionAmount)

    if (!transactionName.trim() || !Number.isFinite(amount) || amount <= 0) {
      setTransactionError('Enter a description and an amount greater than zero.')
      return
    }

    const record = {
      id: editingId ?? Date.now(),
      name: transactionName.trim(),
      amount,
      type: transactionType,
      category: transactionCategory,
      date: transactionDate,
    }

    setTransactions((current) =>
      editingId
        ? current.map((t) => t.id === editingId ? record : t)
        : [record, ...current]
    )

    setShowTransactionForm(false)
    setEditingId(null)
  }

  function deleteTransaction(id) {
    if (window.confirm('Delete this transaction?')) {
      setTransactions((current) => current.filter((t) => t.id !== id))
    }
  }

  const navigation = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Transactions', icon: ArrowLeftRight },
    { name: 'Invoices', icon: FileText },
    { name: 'Insights & AI', icon: ChartNoAxesCombined }
  ]

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <ChartNoAxesCombined size={24} />
          </div>
          <div>
            <h2>Vyapar<span>Vision</span></h2>
            <p>BUSINESS FINANCE</p>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <p className="section-label">WORKSPACE</p>
        <div className="business-card">
          <div className="business-avatar">G</div>
          <div>
            <strong>Greenleaf Stores</strong>
            <small>Retail business</small>
          </div>
        </div>

        <p className="section-label">MENU</p>
        <nav className="navigation">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${activeTab === name ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(name)
                setMenuOpen(false)
              }}
            >
              <Icon size={19} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={20} />
            <h3>Smarter business decisions</h3>
            <p>Understand your numbers and plan your next move.</p>
            <button onClick={() => setActiveTab('Insights & AI')}>
              Explore insights <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="profile">
            <div className="profile-avatar">MR</div>
            <div>
              <strong>Business Owner</strong>
              <small>Demo workspace</small>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">Workspace <span>/</span> {activeTab}</div>
          <div className="top-actions">
            <button className="search-button" aria-label="Search">
              <Search size={19} />
            </button>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <i />
            </button>
            <div className="top-avatar">BO</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">YOUR BUSINESS AT A GLANCE</p>
              <h1>
                {activeTab === 'Overview'
                  ? 'Business overview'
                  : activeTab}
              </h1>
              <p className="subtitle">
                Here’s what’s happening with your business today.
              </p>
            </div>
            <button className="primary-button" onClick={() => setActiveTab('Invoices')}>
              <Plus size={18} /> Create invoice
            </button>
          </section>

          {activeTab === 'Overview' && (
            <>
              <section className="metrics">
                <Metric
                title="Total revenue"
                value={formatINR(totalIncome)}
                change="Income recorded"
                icon={Wallet}
                positive
                />

               <Metric
               title="Total expenses"
               value={formatINR(totalExpenses)}
               change="Expenses recorded"
               icon={TrendingDown}
              />

                <Metric
               title="Net cash flow"
               value={formatINR(netCashFlow)}
               change="Income minus expenses"
               icon={TrendingUp}
               positive={netCashFlow >= 0}
               />

                <Metric
                 title="Pending invoices"
                 value="₹0"
                  change="No invoices tracked yet"
                  icon={Clock}
                  />
              </section>

              <section className="dashboard-grid">
                <div className="panel cash-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Cash flow overview</h2>
                      <p>Track your business income and expenses</p>
                    </div>
                    <select aria-label="Chart period" defaultValue="7 days">
                      <option>7 days</option>
                      <option>30 days</option>
                      <option>90 days</option>
                    </select>
                  </div>

                  <div className="chart-legend">
                    <span><i className="legend-blue" /> Income</span>
                    <span><i className="legend-lavender" /> Expenses</span>
                  </div>

                  <div className="chart">
                    <div className="chart-grid">
                      <span>₹30k</span>
                      <span>₹20k</span>
                      <span>₹10k</span>
                      <span>₹0</span>
                    </div>
                  <div className="bars">
                      
                     {last7Days.map((day) => (
                     <div className="bar-group" key={day.key}>
                     <div className="bar-pair">
                     <div
                     className="bar income-bar"
                     title={`Income: ${formatINR(day.income)}`}
                     style={{
                      height: `${(day.income / chartMaximum) * 100}%`,
                      }}
                      />
                     <div
                     className="bar expense-bar"
                     title={`Expenses: ${formatINR(day.expense)}`}
                     style={{
                     height: `${(day.expense / chartMaximum) * 100}%`,
                     }}
                     />
                    </div>
                     <span>{day.label}</span>
                       </div>
                      ))}

                    </div>
                  </div>

                 
                    <div className="chart-summary">
                    <div>
                      <small>Last 7 days income</small>
                      <strong>
                    {formatINR(
                     last7Days.reduce((sum, day) => sum + day.income, 0)
                       )}
                      </strong>
                   </div>
                   <div>
                    <small>Last 7 days expenses</small>
                     <strong>
                     {formatINR(
                        last7Days.reduce((sum, day) => sum + day.expense, 0)
                           )}
                         </strong>
                     </div>
                      </div>


                <div className="panel insights-panel">
                  <div className="panel-heading">
                    <div>
                      <h2><Sparkles size={18} /> Smart insights</h2>
                      <p>Your business, decoded</p>
                    </div>
                    <span className="ai-badge">AI PREVIEW</span>
                  </div>

                  <div className="health-card">
                    <span className="health-label">CASH FLOW HEALTH</span>
                    <span className="health-status">Good</span>
                    <h3>You’re building a healthy cash buffer.</h3>
                    <p>
                      Your sample income is higher than your expenses.
                      Keep an eye on upcoming supplier payments.
                    </p>
                  </div>

                  <div className="insight-item">
                    <div className="insight-icon"><Clock size={18} /></div>
                    <div>
                      <strong>Invoices need attention</strong>
                      <p>Follow up on outstanding customer payments.</p>
                    </div>
                  </div>

                  <div className="insight-item">
                    <div className="insight-icon"><TrendingUp size={18} /></div>
                    <div>
                      <strong>Review spending</strong>
                      <p>Look for opportunities to optimize expenses.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Recent transactions</h2>
                      <p>Your latest business activity</p>
                    </div>
                    <button className="text-button" onClick={() => setActiveTab('Transactions')}>
                      View all →
                    </button>
                  </div>

                  <Transaction name="Retail sales" date="Today, 10:42 AM" amount="+₹28,500" positive />
                  <Transaction name="Supplier payment" date="Today, 09:18 AM" amount="−₹8,400" />
                  <Transaction name="Online order" date="Yesterday" amount="+₹12,750" positive />
                </div>

                <div className="panel balance-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Business finances</h2>
                      <p>Sample account summary</p>
                    </div>
                    <CircleDollarSign size={21} />
                  </div>
                  <p className="balance-label">Available balance</p>
                  <h2 className="balance-value">₹1,04,000</h2>
                  <div className="balance-progress">
                    <div />
                  </div>
                  <p className="balance-note">Illustrative balance based on demo data.</p>
                </div>
              </section>
            </>
          )}

          {activeTab === 'Transactions' && (
            <section className="panel simple-page">
              <h2>Transactions</h2>
              <p>Review incoming payments and business expenses.</p>
              <Transaction name="Retail sales" date="Today" amount="+₹28,500" positive />
              <Transaction name="Supplier payment" date="Today" amount="−₹8,400" />
              <Transaction name="Online order settlement" date="Yesterday" amount="+₹12,750" positive />
              <Transaction name="Store utilities" date="Yesterday" amount="−₹3,200" />
            </section>
          )}

          {activeTab === 'Invoices' && (
            <section className="panel simple-page">
              <h2>Invoice management</h2>
              <p>Keep track of payments due from your customers.</p>
              <div className="invoice-placeholder">
                <FileText size={32} />
                <h3>Your invoice workspace</h3>
                <p>Invoice creation and payment tracking will be added next.</p>
              </div>
            </section>
          )}

          {activeTab === 'Insights & AI' && (
            <section className="panel simple-page">
              <h2><Sparkles size={20} /> Business insights</h2>
              <p>Explore recommendations based on your business figures.</p>
              <div className="health-card">
                <span className="health-label">SUGGESTED ACTION</span>
                <h3>Keep monitoring your cash flow.</h3>
                <p>Plan upcoming expenses and follow up on overdue invoices. These are sample insights, not actual AI predictions.</p>
              </div>
            </section>
          )}

          <footer className="footer">
            <span>© 2026 VyaparVision</span>
            <span><i /> Demo workspace · Sample data only</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

function Metric({ title, value, change, icon: Icon, positive }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{title}</span>
        <div className="metric-icon"><Icon size={19} /></div>
      </div>
      <h2>{value}</h2>
      <div className="metric-change">
        <span className={positive ? 'positive' : ''}>
          {positive ? <TrendingUp size={13} /> : null} {change}
        </span>
        <small>vs. previous period</small>
      </div>
    </div>
  )
}

function Transaction({ name, date, amount, positive }) {
  return (
    <div className="transaction-row">
      <div className={`transaction-icon ${positive ? 'received' : ''}`}>
        {positive ? <TrendingDown size={18} /> : <ArrowLeftRight size={18} />}
      </div>
      <div className="transaction-info">
        <strong>{name}</strong>
        <small>{date}</small>
      </div>
      <strong className={positive ? 'amount-positive' : 'amount-negative'}>
        {amount}
      </strong>
    </div>
  )
}

export default App