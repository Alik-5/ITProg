const express = require('express');
const path = require('path');

const sendEmailHandler = require('./api/send-email');

const app = express();
const PORT = Number(process.env.PORT) || 10000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;

app.disable('x-powered-by');

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && 'body' in error) {
        return res.status(400).json({
            ok: false,
            error: 'Invalid JSON body.'
        });
    }

    return next(error);
});

app.get('/healthz', (req, res) => {
    res.status(200).json({
        ok: true,
        service: 'bitaro-web',
        timestamp: new Date().toISOString()
    });
});

app.all('/api/send-email', (req, res) => sendEmailHandler(req, res));

app.use(express.static(ROOT_DIR, {
    extensions: ['html']
}));

app.get('/', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'profile.html'));
});

app.get('/payment-success', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'payment-success.html'));
});

app.get('/payment-cancel', (req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'payment-cancel.html'));
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
    console.log(`Bitaro server listening on http://${HOST}:${PORT}`);
});
