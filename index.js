const express = require('express');
const app = express();

app.get('/', (req,res) => {
    res.send('Hello World');
});

app.use(express.json());

app.post('/data', (req,res) => {
    console.dir(req.body);
    res.send('Your message was: ' + req.body?.data);
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});