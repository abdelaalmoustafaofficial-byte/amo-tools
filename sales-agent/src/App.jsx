import { useMemo, useState } from 'react'
import {
  BarChart3,
  Bot,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  FileText,
  LayoutDashboard,
  MessageCircleMore,
  Package,
  Search,
  Send,
  Settings,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

const products = [
  {
    name: 'حزمة التسويق الرقمي',
    price: '1,499',
    tag: 'الأكثر مبيعاً',
    description: 'هوية بصرية، خطة محتوى، وحملة إعلانات لمدة شهر.',
  },
  {
    name: 'مصمم المتاجر الذكي',
    price: '899',
    tag: 'جديد',
    description: 'متجر إلكتروني متجاوب وربط ببوابة الدفع والشحن.',
  },
  {
    name: 'منصة الدورات التعليمية',
    price: '1,999',
    tag: 'للشركات',
    description: 'نظام دروس، شهادات، اشتراكات ولوحة إحصاءات متقدمة.',
  },
]

const navItems = [
  { label: 'نظرة عامة', icon: LayoutDashboard },
  { label: 'المحادثات', icon: MessageCircleMore, badge: '8' },
  { label: 'العملاء', icon: Users },
  { label: 'المنتجات', icon: Package },
  { label: 'التقارير', icon: BarChart3 },
]

function App() {
  const [activeNav, setActiveNav] = useState('المحادثات')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'أهلاً محمد، أنا رائد — وكيل المبيعات الذكي. كيف أقدر أساعدك اليوم؟',
      time: '10:24 ص',
    },
  ])
  const [leadScore, setLeadScore] = useState(72)
  const [selectedProduct, setSelectedProduct] = useState(products[0])

  const response = (text) => {
    const value = text.trim()
    if (!value) return null
    const lower = value.toLowerCase()
    let answer

    if (lower.includes('سعر') || lower.includes('تكلفة')) {
      answer = 'تبدأ الباقات من 899 ر.س. ومناسبة حسب احتياجك. هل تفضل باقة فردية أو للشركة؟'
    } else if (lower.includes('شامل') || lower.includes('مميزات') || lower.includes('حزمة')) {
      answer =
        'حزمة التسويق الرقمي تشمل الهوية البصرية، خطة محتوى شهرية، وحملة إعلانات ممولة مع تقرير أداء أسبوعي.'
    } else if (lower.includes('متجر') || lower.includes('شراء')) {
      answer =
        'مصمم المتاجر الذكي يشمل التصميم، ربط الدفع والشحن، وإضافة المنتجات. أقدر أحجز لك عرضاً توضيحياً لمدة 20 دقيقة.'
    } else if (lower.includes('موعد') || lower.includes('عرض')) {
      answer = 'ممتاز. متى يناسبك؟ أستطيع ترتيب عرض غداً الساعة 11 صباحاً أو 4 عصراً.'
      setLeadScore((score) => Math.min(score + 8, 100))
    } else {
      answer =
        'فهمت احتياجك. سأقارن لك الخيارات المناسبة وأوضح ما يشمل كل خيار، ثم نحدد الأنسب دون الالتزام.'
    }
    return answer
  }

  const sendMessage = () => {
    const reply = response(input)
    if (!reply) return
    setMessages((current) => [
      ...current,
      { from: 'user', text: input.trim(), time: 'الآن' },
      { from: 'bot', text: reply, time: 'الآن' },
    ])
    setInput('')
  }

  const sendQuickPrompt = (text) => {
    const reply = response(text)
    if (!reply) return
    setMessages((current) => [
      ...current,
      { from: 'user', text, time: 'الآن' },
      { from: 'bot', text: reply, time: 'الآن' },
    ])
  }

  const summary = useMemo(
    () => ({
      status: leadScore >= 85 ? 'جاهز للشراء' : 'مهتم',
      value: 'محتمل',
    }),
    [leadScore],
  )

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
                {item.badge && <b>{item.badge}</b>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><CircleHelp size={19} /><span>المساعدة</span></button>
          <button className="nav-item"><Settings size={19} /><span>الإعدادات</span></button>
          <div className="profile">
            <div className="avatar">سع</div>
            <div>
              <strong>سارة العتيبي</strong>
              <span>مديرة المبيعات</span>
            </div>
            <ChevronLeft size={17} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">المحادثات</span>
            <h1>وكيل المبيعات الذكي</h1>
          </div>
          <div className="top-actions">
            <button className="search-button" aria-label="بحث"><Search size={18} /></button>
            <button className="agent-status"><span /> الوكيل متصل</button>
          </div>
        </header>

        <div className="workspace">
          <section className="chat-card">
            <div className="chat-header">
              <div className="customer">
                <div className="customer-avatar">م</div>
                <div>
                  <h2>محمد أحمد</h2>
                  <p><span /> متصل الآن</p>
                </div>
              </div>
              <button className="close-button" aria-label="إغلاق"><X size={18} /></button>
            </div>

            <div className="messages">
              <div className="day-divider"><span>اليوم</span></div>
              {messages.map((message, index) => (
                <div className={`message-row ${message.from}`} key={`${message.text}-${index}`}>
                  {message.from === 'bot' && <div className="bot-avatar"><Bot size={17} /></div>}
                  <div className="message-content">
                    <div className="bubble">{message.text}</div>
                    <time>{message.time}</time>
                  </div>
                  {message.from === 'user' && <div className="mini-avatar">م</div>}
                </div>
              ))}

              <div className="quick-prompts">
                <button onClick={() => sendQuickPrompt('ما هي مميزات حزمة التسويق؟')}><Sparkles size={15} /> مميزات الحزمة</button>
                <button onClick={() => sendQuickPrompt('ما هي الأسعار؟')}>الأسعار والتكلفة</button>
                <button onClick={() => sendQuickPrompt('أريد حجز موعد عرض')}>حجز عرض توضيحي</button>
              </div>
            </div>

            <div className="composer">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
                placeholder="اكتب ردك هنا..."
                aria-label="رسالة"
              />
              <button className="send-button" onClick={sendMessage} aria-label="إرسال">
                <Send size={19} />
              </button>
            </div>
          </section>

          <aside className="details-panel">
            <div className="details-section lead-header">
              <div>
                <span>العميل المحتمل</span>
                <h2>محمد أحمد</h2>
              </div>
              <div className="lead-avatar">م</div>
            </div>

            <div className="details-section">
              <div className="score-row">
                <span>درجة الاهتمام</span>
                <strong>{leadScore}%</strong>
              </div>
              <div className="score-track"><span style={{ width: `${leadScore}%` }} /></div>
              <div className="score-meta">
                <span>{summary.status}</span>
                <span>قيمة متوقعة: 1,499 ر.س</span>
              </div>
            </div>

            <div className="details-section">
              <h3>بيانات العميل</h3>
              <div className="detail-row"><span>البريد الإلكتروني</span><strong>mohamed@example.com</strong></div>
              <div className="detail-row"><span>رقم الهاتف</span><strong>050 123 4567</strong></div>
              <div className="detail-row"><span>المصدر</span><strong>الموقع الإلكتروني</strong></div>
            </div>

            <div className="details-section">
              <div className="section-title">
                <h3>المنتج المقترح</h3>
                <ChevronDown size={16} />
              </div>
              <button className="product-card" onClick={() => setSelectedProduct(products[(products.indexOf(selectedProduct) + 1) % products.length])}>
                <div className="product-icon"><Package size={20} /></div>
                <div>
                  <strong>{selectedProduct.name}</strong>
                  <span>{selectedProduct.tag}</span>
                </div>
                <b>{selectedProduct.price} ر.س</b>
              </button>
            </div>

            <div className="details-section timeline">
              <h3>آخر النشاطات</h3>
              <div className="activity">
                <div className="activity-icon"><MessageCircleMore size={15} /></div>
                <div><strong>بدء المحادثة</strong><span>منذ 12 دقيقة</span></div>
              </div>
              <div className="activity">
                <div className="activity-icon"><FileText size={15} /></div>
                <div><strong>عرض تفاصيل الحزمة</strong><span>منذ 8 دقائق</span></div>
              </div>
              <div className="activity">
                <div className="activity-icon"><Clock3 size={15} /></div>
                <div><strong>طلب موعد عرض</strong><span>منذ دقيقتين</span></div>
              </div>
            </div>

            <button className="complete-button">إكمال بالتفاصيل البشرية</button>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default App
