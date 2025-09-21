const express = require('express');
const app = express();

app.get('/user', (req, res) => {
  const user = req.query.user;
  eval(user); // vulnerabilidade proposital
  res.send('Usuário processado');
});

app.listen(3000, () => console.log('Servidor rodando'));
