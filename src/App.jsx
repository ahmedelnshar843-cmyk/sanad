import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState('الكل')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', city: '', type: 'دم' })

  useEffect(() => {
    fetch('http://localhost:5000/requests')
      .then(r => r.json())
      .then(setRequests)
      .catch(() => setRequests([
        { id: 1, type: 'دم', title: 'محتاج دم O+ في الإسكندرية', city: 'سيدي بشر' },
        { id: 2, type: 'دوا', title: 'دوا ناقص - انسولين', city: 'المنشية' },
        { id: 3, type: 'توصيل', title: 'توصيل حاج كبير للمستشفى', city: 'سموحة' },
      ]))
  }, [])

  const filtered = filter === 'الكل' ? requests : requests.filter(r => r.type === filter)

  const addRequest = () => {
    if (!form.title || !form.city) return alert('كمل البيانات!')
    setRequests([{ id: Date.now(), ...form }, ...requests])
    setShowForm(false)
    setForm({ title: '', city: '', type: 'دم' })
  }

  const emoji = { 'دم': '🩸', 'دوا': '💊', 'توصيل': '🚗' }

  return (
    <div className="app">
      <header className="hero">
        <h1>❤️ سند</h1>
        <p>ساعد غيرك، وحد هيساعدك لما تحتاج</p>
        <div className="hero-btns">
          <button onClick={() => setFilter('دم')}>🩸 اطلب دم</button>
          <button onClick={() => setFilter('دوا')}>💊 اطلب دوا</button>
          <button onClick={() => setFilter('توصيل')}>🚗 اطلب توصيل</button>
        </div>
        <button className="add-btn" onClick={() => setShowForm(true)}>+ اطلب مساعدة جديدة</button>
      </header>

      <div className="filters">
        {['الكل', 'دم', 'دوا', 'توصيل'].map(f => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-box">
            <h3>اطلب مساعدة</h3>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              <option>دم</option><option>دوا</option><option>توصيل</option>
            </select>
            <input placeholder="اكتب طلبك... مثال: محتاج دم O+" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            <input placeholder="المنطقة... مثال: سيدي بشر" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
            <button className="send" onClick={addRequest}>انشر الطلب</button>
            <button className="close" onClick={() => setShowForm(false)}>إلغاء</button>
          </div>
        </div>
      )}

      <h2 className="title">آخر الطلبات ({filtered.length})</h2>
      <div className="grid">
        {filtered.map(r => (
          <div key={r.id} className="card">
            <div className="card-top"><span className="badge">{emoji[r.type]} {r.type}</span><span>📍 {r.city}</span></div>
            <h3>{r.title}</h3>
            <button className="help" onClick={() => alert('شكرا ليك! تواصل مع صاحب الطلب ❤️')}>انا هساعد 🙋‍♂️</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App