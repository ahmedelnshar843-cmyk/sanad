function App() {
  return (
    <div style={{ direction: 'rtl', padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>سند ❤️</h1>
      <p>ساعد غيرك، وحد هيساعدك لما تحتاج</p>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button>🩸 اطلب دم</button>
        <button>💊 اطلب دوا</button>
        <button>🚗 اطلب توصيل</button>
      </div>

      <h2>آخر الطلبات</h2>
      <p>محتاج دم O+ في الإسكندرية - سيدي بشر</p>
      <p>دوا ناقص - انسولين - المنشية</p>
    </div>
  )
}

export default App