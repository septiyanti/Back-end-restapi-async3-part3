const express = require('express');
const app = express();

app.use(express.json());

let users = [];


app.get('/api/users', (req, res) => {
  res.json(users);
});


app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.json(user);
});


app.post('/api/users', (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});


app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });

  user.name = req.body.name;
  user.email = req.body.email;

  res.json(user);
});


app.delete('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });

  users = users.filter(u => u.id != req.params.id);

  res.json({ message: 'User berhasil dihapus' });
});


app.get('/', (req, res) => {
  res.send('API jalan');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});