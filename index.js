const express = require('express');

const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('Server work on. this is a message! OK?');
});

app.get('/hello', (req, res) => {
    res.json({ message: 'Hello this is messafe from hello address!', success: true });
});


app.listen(PORT, () => {
console.log(`server is runnig on http://localhost:${PORT}`);
});