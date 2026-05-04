const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use('/md5/static', express.static(path.join(__dirname, 'md5')));
app.use('/argon/static', express.static(path.join(__dirname, 'argon')));

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/md5', (req, res) => res.sendFile(path.join(__dirname, 'md5/md5-decode.html')));
app.get('/Argon2id', (req, res) => res.sendFile(path.join(__dirname, 'argon/argon2id.html')));

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
