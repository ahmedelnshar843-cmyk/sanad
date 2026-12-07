import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState('الكل')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', city: '', type: 'دم', phone: '' })

  useEffect(() => {
    fetch('http://localhost:5000/requests')
      .then(r => r.json())
      .then(setRequests)
      .catch(() => setRequests([
        { id: 1, type: 'دم', title: 'محتاج دم O+ في الإسكندرية', city: 'سيدي بشر', phone: '01012345678' },
        { id: 2, type: 'دوا', title: 'دوا ناقص - انسولين', city: 'المنشية', phone: '01223456789' },
        { id: 3, type: 'توصيل', title: 'توصيل حاج كبير للمستشفى', city: 'سموحة', phone: '01134567890' },
      ]))
  }, [])

  const filtered = filter === 'الكل' ? requests : requests.filter(r => r.type === filter)

  const addRequest = () => {
    if (!form.title || !form.city || !form.phone) return alert('كمل البيانات! لازم رقم الموبايل 📱')
    setRequests([{ id: Date.now(), ...form }, ...requests])
    setShowForm(false)
    setForm({ title: '', city: '', type: 'دم', phone: '' })
  }

  const emoji = { 'دم': '🩸', 'دوا': '💊', 'توصيل': '🚗' }

  const cleanPhone = (phone) => {
    let p = phone.replace(/\D/g, '')
    if (p.startsWith('0')) p = p.slice(1)
    return p
  }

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
            <input placeholder="رقم الموبايل للتواصل 📱 مثال: 01012345678" type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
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
            {r.phone && <p style={{margin: '8px 0'}}>📱 {r.phone}</p>}
            <div style={{display: 'flex', gap: '8px'}}>
              <a href={`tel:${r.phone}`} style={{flex: 1, textAlign: 'center', background: '#22c55e', color: 'white', padding: '10px', borderRadius: '10px', textDecoration: 'none'}}>📞 اتصال</a>
              <a href={`https://wa.me/20${cleanPhone(r.phone || '')}`} target="_blank" rel="noreferrer" style={{flex: 1, textAlign: 'center', background: '#25D366', color: 'white', padding: '10px', borderRadius: '10px', textDecoration: 'none'}}>💬 واتساب</a>
            </div>
            <button className="help" onClick={() => alert('شكرا ليك! تواصل مع صاحب الطلب ❤️')}>انا هساعد 🙋‍♂️</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App