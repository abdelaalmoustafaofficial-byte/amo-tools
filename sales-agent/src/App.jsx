import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Bot,
  Check,
  ChevronDown,
  Download,
  LayoutDashboard,
  MessageCircleMore,
  Package,
  Plus,
  Send,
  Settings,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import './App.css'

const initialProducts = [
  {
    id: 'marketing',
    name: 'حزمة التسويق الرقمي',
    price: 1499,
    tag: 'الأكثر مبيعاً',
    description: 'هوية بصرية، خطة محتوى، وحملة إعلانات لمدة شهر.',
  },
  {
    id: 'store',
    name: 'مصمم المتاجر الذكي',
    price: 899,
    tag: 'جديد',
    description: 'متجر إلكتروني متجاوب وربط ببوابة الدفع والشحن.',
  },
  {
    id: 'courses',
    name: 'منصة الدورات التعليمية',
    price: 1999,
    tag: 'للشركات',
    description: 'نظام دروس، شهادات، اشتراكات ولوحة إحصاءات متقدمة.',
  },
]

const initialLeads = [
  {
    id: 'sample-lead',
    name: 'محمد أحمد',
    email: 'mohamed@example.com',
    phone: '050 123 4567',
    source: 'الموقع الإلكتروني',
    status: 'مهتم',
    score: 72,
    productId: 'marketing',
    createdAt: new Date().toISOString(),
  },
]

const initialMessages = [
  {
    id: 'welcome',
    from: 'bot',
    text: 'أهلاً محمد، أنا رائد — وكيل المبيعات. اسألني عن الأسعار أو تفاصيل أي منتج رقمي.',
    time: 'الآن',
  },
]

const navItems = [
  { label: 'نظرة عامة', icon: LayoutDashboard },
  { label: 'المحادثات', icon: MessageCircleMore },
  { label: 'العملاء', icon: Users },
  { label: 'المنتجات', icon: Package },
  { label: 'التقارير', icon: BarChart3 },
]

const storageKeys = {
  products: 'nawa-sales-products',
  leads: 'nawa-sales-leads',
  messages: 'nawa-sales-messages',
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ar-SA')} ر.س`
}

function downloadLeads(leads) {
  const columns = ['الاسم', 'البريد الإلكتروني', 'الهاتف', 'المصدر', 'الحالة', 'الاهتمام']
  const rows = leads.map((lead) => [
    lead.name,
    lead.email,
    lead.phone,
    lead.source,
    lead.status,
    `${lead.score}%`,
  ])
  const csv = [columns, ...rows]
    .map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
  const link = document.createElement('a')
  const fileUrl = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }))
  link.href = fileUrl
  link.download = 'sales-leads.csv'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000)
}

function App() {
  const [activeNav, setActiveNav] = useState('المحادثات')
  const [input, setInput] = useState('')
  const [products, setProducts] = useState(() => readStorage(storageKeys.products, initialProducts))
  const [leads, setLeads] = useState(() => readStorage(storageKeys.leads, initialLeads))
  const [conversations, setConversations] = useState(() => {
    const saved = readStorage(storageKeys.messages, { 'sample-lead': initialMessages })
    return Array.isArray(saved) ? { 'sample-lead': saved } : saved
  })
  const [selectedLeadId, setSelectedLeadId] = useState(() => {
    const saved = readStorage(storageKeys.leads, initialLeads)
    return saved[0]?.id ?? initialLeads[0].id
  })
  const [notice, setNotice] = useState('')
  const [productForm, setProductForm] = useState({ name: '', price: '', description: '' })
  const [leadForm, setLeadForm] = useState({ name: '', email: '', phone: '' })

  useEffect(() => {
    localStorage.setItem(storageKeys.products, JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem(storageKeys.leads, JSON.stringify(leads))
  }, [leads])

  useEffect(() => {
    localStorage.setItem(storageKeys.messages, JSON.stringify(conversations))
  }, [conversations])

  const activeLead = leads.find((lead) => lead.id === selectedLeadId) ?? leads[0]
  const selectedProduct = products.find((product) => product.id === activeLead?.productId) ?? products[0]
  const wonLeads = leads.filter((lead) => lead.status === 'تم البيع').length
  const totalPipeline = leads
    .filter((lead) => lead.status !== 'تم البيع')
    .reduce((sum, lead) => sum + (products.find((product) => product.id === lead.productId)?.price ?? 0), 0)

  const pageTitle = useMemo(
    () => ({
      'نظرة عامة': 'نظرة عامة',
      'المحادثات': 'وكيل المبيعات الذكي',
      'العملاء': 'إدارة العملاء',
      'المنتجات': 'كتالوج المنتجات',
      'التقارير': 'تقارير المبيعات',
    })[activeNav],
    [activeNav],
  )

  const agentReply = (text) => {
    const normalized = text.toLowerCase()
    const product = products.find((item) => normalized.includes(item.name.toLowerCase()))
    if (normalized.includes('سعر') || normalized.includes('تكلفة') || normalized.includes('كم')) {
      if (product) return `${product.name} بسعر ${formatPrice(product.price)}. ${product.description} هل تود معرفة المزيد أو تسجيل اهتمامك؟`
      return `أسعار منتجاتنا تبدأ من ${formatPrice(Math.min(...products.map((item) => item.price)))}. ${products.map((item) => `${item.name}: ${formatPrice(item.price)}`).join('، ')}. أي منتج يناسبك؟`
    }
    if (product || normalized.includes('مميزات') || normalized.includes('تفاصيل')) {
      const match = product ?? selectedProduct
      return `${match.name}: ${match.description} سعره ${formatPrice(match.price)}. هل ترغب أن أسجل اهتمامك به؟`
    }
    if (normalized.includes('شراء') || normalized.includes('مهتم') || normalized.includes('موعد') || normalized.includes('عرض')) {
      setLeads((current) =>
        current.map((lead) =>
          lead.id === activeLead?.id
            ? { ...lead, status: 'متابعة مطلوبة', score: Math.min(lead.score + 12, 100) }
            : lead,
        ),
      )
      return `يسعدني اهتمامك! سجلت طلب المتابعة لفريق المبيعات حول ${selectedProduct?.name ?? 'المنتجات الرقمية'}. سيتواصل معك الفريق لتحديد الخطوة التالية.`
    }
    return `أقدر أساعدك بمعلومات المنتجات والأسعار. لدينا ${products.map((item) => item.name).join('، ')}. ما الذي تبحث عنه؟`
  }

  const appendExchange = (text) => {
    const customerMessage = text.trim()
    if (!customerMessage) return
    const reply = agentReply(customerMessage)
    const time = new Intl.DateTimeFormat('ar-SA', { hour: 'numeric', minute: '2-digit' }).format(new Date())
    setConversations((current) => ({
      ...current,
      [activeLead.id]: [
        ...(current[activeLead.id] ?? initialMessages),
        { id: crypto.randomUUID(), from: 'user', text: customerMessage, time },
        { id: crypto.randomUUID(), from: 'bot', text: reply, time },
      ],
    }))
    setInput('')
  }

  const saveLead = () => {
    if (!leadForm.name.trim()) {
      setNotice('اكتب اسم العميل أولاً.')
      return
    }
    const lead = {
      id: crypto.randomUUID(),
      ...leadForm,
      source: 'إضافة يدوية',
      status: 'جديد',
      score: 25,
      productId: products[0]?.id,
      createdAt: new Date().toISOString(),
    }
    setLeads((current) => [lead, ...current])
    setSelectedLeadId(lead.id)
    setLeadForm({ name: '', email: '', phone: '' })
    setNotice('تم حفظ العميل في هذا المتصفح.')
    window.setTimeout(() => setNotice(''), 3000)
  }

  const addProduct = (event) => {
    event.preventDefault()
    if (!productForm.name.trim() || Number(productForm.price) <= 0) return
    setProducts((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: productForm.name.trim(),
        price: Number(productForm.price),
        tag: 'جديد',
        description: productForm.description.trim() || 'منتج رقمي جديد.',
      },
    ])
    setProductForm({ name: '', price: '', description: '' })
    setNotice('تمت إضافة المنتج وحفظه محلياً.')
    window.setTimeout(() => setNotice(''), 3000)
  }

  const markAsWon = () => {
    if (!activeLead) return
    setLeads((current) =>
      current.map((lead) =>
        lead.id === activeLead.id ? { ...lead, status: 'تم البيع', score: 100 } : lead,
      ),
    )
    setNotice('تم تحديث حالة العميل إلى تم البيع.')
    window.setTimeout(() => setNotice(''), 3000)
  }

  const resetDemo = () => {
    if (!window.confirm('سيتم حذف بيانات هذا المتصفح وإعادة بيانات العرض التجريبية. هل تريد المتابعة؟')) return
    Object.values(storageKeys).forEach((key) => localStorage.removeItem(key))
    window.location.reload()
  }

  return (
    <div className="app-shell" dir="rtl">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Zap size={19} fill="currentColor" /></div>
          <span>نواة</span>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
                key={item.label}
                onClick={() => setActiveNav(item.label)}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.label === 'العملاء' && <b>{leads.length}</b>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={resetDemo}><Settings size={19} /><span>إعادة بيانات العرض</span></button>
          <div className="profile">
            <div className="avatar">سع</div>
            <div><strong>مساحة تجريبية</strong><span>الحفظ على هذا الجهاز</span></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">{activeNav}</span>
            <h1>{pageTitle}</h1>
          </div>
          <div className="top-actions">
            <span className="demo-status"><span /> وضع تجريبي</span>
            <button className="export-button" onClick={() => downloadLeads(leads)}><Download size={16} /> تصدير العملاء</button>
          </div>
        </header>

        {notice && <div className="notice" role="status">{notice}</div>}

        {activeNav === 'المحادثات' && activeLead && (
          <div className="workspace">
            <section className="chat-card">
              <div className="chat-header">
                <div className="customer">
                  <div className="customer-avatar">{activeLead.name.slice(0, 1)}</div>
                  <div><h2>{activeLead.name}</h2><p><span /> محادثة تجريبية محفوظة على هذا الجهاز</p></div>
                </div>
                <select
                  className="lead-select"
                  value={activeLead.id}
                  onChange={(event) => setSelectedLeadId(event.target.value)}
                  aria-label="اختيار العميل"
                >
                  {leads.map((lead) => <option key={lead.id} value={lead.id}>{lead.name}</option>)}
                </select>
              </div>

              <div className="messages">
                <div className="day-divider"><span>المحادثة الحالية</span></div>
                {(conversations[activeLead.id] ?? initialMessages).map((message) => (
                  <div className={`message-row ${message.from}`} key={message.id}>
                    {message.from === 'bot' && <div className="bot-avatar"><Bot size={17} /></div>}
                    <div className="message-content">
                      <div className="bubble">{message.text}</div>
                      <time>{message.time}</time>
                    </div>
                    {message.from === 'user' && <div className="mini-avatar">{activeLead.name.slice(0, 1)}</div>}
                  </div>
                ))}
                <div className="quick-prompts">
                  <button onClick={() => appendExchange('ما هي الأسعار؟')}><Sparkles size={15} /> الأسعار</button>
                  <button onClick={() => appendExchange(`ما مميزات ${selectedProduct?.name ?? 'المنتج'}؟`)}>مميزات المنتج</button>
                  <button onClick={() => appendExchange('أريد متابعة وطلب عرض')}>طلب متابعة</button>
                </div>
              </div>

              <div className="composer">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => event.key === 'Enter' && appendExchange(input)}
                  placeholder="اكتب رسالة لتجربة رد الوكيل..."
                  aria-label="رسالة"
                />
                <button className="send-button" onClick={() => appendExchange(input)} aria-label="إرسال"><Send size={19} /></button>
              </div>
            </section>

            <aside className="details-panel">
              <div className="details-section lead-header">
                <div><span>العميل المحتمل</span><h2>{activeLead.name}</h2></div>
                <div className="lead-avatar">{activeLead.name.slice(0, 1)}</div>
              </div>
              <div className="details-section">
                <div className="score-row"><span>درجة الاهتمام</span><strong>{activeLead.score}%</strong></div>
                <div className="score-track"><span style={{ width: `${activeLead.score}%` }} /></div>
                <div className="score-meta"><span>{activeLead.status}</span><span>قيمة محتملة: {formatPrice(selectedProduct?.price)}</span></div>
              </div>
              <div className="details-section">
                <h3>بيانات العميل</h3>
                <div className="detail-row"><span>البريد الإلكتروني</span><strong>{activeLead.email || 'غير مضاف'}</strong></div>
                <div className="detail-row"><span>رقم الهاتف</span><strong>{activeLead.phone || 'غير مضاف'}</strong></div>
                <div className="detail-row"><span>المصدر</span><strong>{activeLead.source}</strong></div>
              </div>
              {selectedProduct && (
                <div className="details-section">
                  <div className="section-title"><h3>المنتج المقترح</h3><ChevronDown size={16} /></div>
                  <div className="product-card">
                    <div className="product-icon"><Package size={20} /></div>
                    <div><strong>{selectedProduct.name}</strong><span>{selectedProduct.tag}</span></div>
                    <b>{formatPrice(selectedProduct.price)}</b>
                  </div>
                </div>
              )}
              <div className="details-section">
                <h3>إجراء البيع</h3>
                <button className="complete-button" onClick={markAsWon}><Check size={15} /> تسجيل عملية بيع</button>
              </div>
              <p className="storage-note">المحادثة والبيانات محفوظة محلياً في هذا المتصفح، وليست متزامنة مع أجهزة أخرى.</p>
            </aside>
          </div>
        )}

        {(activeNav === 'نظرة عامة' || activeNav === 'التقارير') && (
          <section className="page-content">
            <div className="metric-grid">
              <article className="metric-card"><span>إجمالي العملاء</span><strong>{leads.length}</strong><Users size={20} /></article>
              <article className="metric-card"><span>عملاء يحتاجون متابعة</span><strong>{leads.filter((lead) => lead.status === 'متابعة مطلوبة').length}</strong><MessageCircleMore size={20} /></article>
              <article className="metric-card"><span>عمليات البيع</span><strong>{wonLeads}</strong><Check size={20} /></article>
              <article className="metric-card"><span>قيمة الفرص المفتوحة</span><strong>{formatPrice(totalPipeline)}</strong><BarChart3 size={20} /></article>
            </div>
            <section className="data-card">
              <div className="data-card-header"><div><h2>العملاء المحتملون</h2><p>البيانات محفوظة في هذا المتصفح فقط</p></div><button className="export-button" onClick={() => downloadLeads(leads)}><Download size={16} /> تنزيل CSV</button></div>
              <LeadsTable leads={leads} onSelect={(lead) => { setSelectedLeadId(lead.id); setActiveNav('المحادثات') }} />
            </section>
          </section>
        )}

        {activeNav === 'العملاء' && (
          <section className="page-content split-content">
            <section className="data-card">
              <div className="data-card-header"><div><h2>العملاء المحتملون</h2><p>أضف العملاء وتابع حالتهم</p></div><button className="export-button" onClick={() => downloadLeads(leads)}><Download size={16} /> تنزيل CSV</button></div>
              <LeadsTable leads={leads} onSelect={(lead) => { setSelectedLeadId(lead.id); setActiveNav('المحادثات') }} />
            </section>
            <form className="form-card" onSubmit={(event) => { event.preventDefault(); saveLead() }}>
              <h2>إضافة عميل</h2>
              <label>الاسم<input value={leadForm.name} onChange={(event) => setLeadForm({ ...leadForm, name: event.target.value })} placeholder="اسم العميل" required /></label>
              <label>البريد الإلكتروني<input type="email" value={leadForm.email} onChange={(event) => setLeadForm({ ...leadForm, email: event.target.value })} placeholder="name@example.com" /></label>
              <label>رقم الهاتف<input value={leadForm.phone} onChange={(event) => setLeadForm({ ...leadForm, phone: event.target.value })} placeholder="05xxxxxxxx" /></label>
              <button className="primary-button" type="submit"><Plus size={16} /> حفظ العميل</button>
            </form>
          </section>
        )}

        {activeNav === 'المنتجات' && (
          <section className="page-content split-content">
            <div className="product-grid">
              {products.map((product) => (
                <article className="catalog-card" key={product.id}>
                  <div className="catalog-icon"><Package size={22} /></div>
                  <span className="catalog-tag">{product.tag}</span>
                  <h2>{product.name}</h2>
                  <p>{product.description}</p>
                  <strong>{formatPrice(product.price)}</strong>
                </article>
              ))}
            </div>
            <form className="form-card" onSubmit={addProduct}>
              <h2>إضافة منتج رقمي</h2>
              <label>اسم المنتج<input value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} placeholder="مثال: دورة التسويق" required /></label>
              <label>السعر (ر.س)<input type="number" min="1" value={productForm.price} onChange={(event) => setProductForm({ ...productForm, price: event.target.value })} placeholder="299" required /></label>
              <label>الوصف<textarea value={productForm.description} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} placeholder="ما الذي يحصل عليه العميل؟" rows="3" /></label>
              <button className="primary-button" type="submit"><Plus size={16} /> إضافة إلى الكتالوج</button>
            </form>
          </section>
        )}
      </main>
    </div>
  )
}

function LeadsTable({ leads, onSelect }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>العميل</th><th>المصدر</th><th>الحالة</th><th>الاهتمام</th><th /></tr></thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td><strong>{lead.name}</strong><span>{lead.email || lead.phone || 'لا توجد وسيلة تواصل'}</span></td>
              <td>{lead.source}</td><td><span className="status-pill">{lead.status}</span></td><td>{lead.score}%</td>
              <td><button className="text-button" onClick={() => onSelect(lead)}>فتح المحادثة</button></td>
            </tr>
          ))}
          {leads.length === 0 && <tr><td colSpan="5" className="empty-state">لا يوجد عملاء بعد.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export default App
