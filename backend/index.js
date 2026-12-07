const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const requests = [
  { id: 1, type: 'دم', title: 'محتاج دم O+ في الإسكندرية', city: 'سيدي بشر' },
  { id: 2, type: 'دوا', title: 'دوا ناقص - انسولين', city: 'المنشية' },
  { id: 3, type: 'توصيل', title: 'توصيل حاج كبير للمستشفى', city: 'سموحة' },
];

app.get('/requests', (req, res) => {
  res.json(requests);
});

app.listen(5000, () => {
  console.log('Server شغال على http://localhost:5000');
});