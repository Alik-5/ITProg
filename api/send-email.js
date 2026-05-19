const RESEND_API_URL = 'https://api.resend.com/emails';

function getJsonBody(req) {
    if (!req.body) {
        return {};
    }

    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch (error) {
            return {};
        }
    }

    return req.body;
}

function isValidEmail(value) {
    return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildEmailHtml({ name, service, price, date, supportEmail, supportPhone, companyName }) {
    return `
        <div style="font-family: Arial, sans-serif; color: #1f2937; max-width: 620px; margin: 0 auto; padding: 24px;">
            <h2 style="margin: 0 0 16px; color: #00a3d7;">Thank you for your order, ${escapeHtml(name)}.</h2>
            <p style="margin: 0 0 16px;">We received your request and recorded the order details below.</p>

            <div style="background: #f3f7fa; border-radius: 12px; padding: 16px; margin: 0 0 20px;">
                <p style="margin: 0 0 8px;"><strong>Service:</strong> ${escapeHtml(service)}</p>
                <p style="margin: 0 0 8px;"><strong>Price:</strong> RUB ${Number(price).toLocaleString('ru-RU')}</p>
                <p style="margin: 0;"><strong>Date:</strong> ${escapeHtml(date)}</p>
            </div>

            <p style="margin: 0 0 16px;">After this step, you can continue to the payment page from the website.</p>
            <p style="margin: 0 0 8px;">If you have questions, reply to this email or contact us directly.</p>
            <p style="margin: 0 0 24px;">
                Email: <a href="mailto:${escapeHtml(supportEmail)}">${escapeHtml(supportEmail)}</a><br>
                Phone: ${escapeHtml(supportPhone)}
            </p>

            <hr style="border: 0; border-top: 1px solid #dbe3ea; margin: 24px 0;">
            <p style="margin: 0; color: #6b7280; font-size: 12px;">${escapeHtml(companyName)} automated order confirmation.</p>
        </div>
    `;
}

function buildEmailText({ name, service, price, date, supportEmail, supportPhone, companyName }) {
    return [
        `Thank you for your order, ${name}.`,
        '',
        'We received your request and recorded the order details below.',
        `Service: ${service}`,
        `Price: RUB ${Number(price).toLocaleString('ru-RU')}`,
        `Date: ${date}`,
        '',
        'After this step, you can continue to the payment page from the website.',
        `Questions? Contact us at ${supportEmail} or ${supportPhone}.`,
        '',
        `${companyName} automated order confirmation.`
    ].join('\n');
}

async function sendWithResend({ apiKey, from, replyTo, to, subject, html, text }) {
    const response = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            from,
            to: [to],
            subject,
            html,
            text,
            reply_to: replyTo
        })
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
        const details = payload && payload.message ? ` ${payload.message}` : '';
        throw new Error(`Resend request failed.${details}`.trim());
    }

    return payload;
}

module.exports = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Allow', 'POST, OPTIONS');

    if (req.method === 'OPTIONS') {
        return res.status(204).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({
            ok: false,
            error: 'Method not allowed.'
        });
    }

    const provider = (process.env.EMAIL_PROVIDER || 'resend').toLowerCase();
    const resendApiKey = process.env.RESEND_API_KEY;
    const emailFrom = process.env.EMAIL_FROM;
    const emailReplyTo = process.env.EMAIL_REPLY_TO || emailFrom;
    const supportEmail = process.env.SUPPORT_EMAIL || emailReplyTo || emailFrom || 'info@example.com';
    const supportPhone = process.env.SUPPORT_PHONE || '+7 (999) 123-45-67';
    const companyName = process.env.COMPANY_NAME || 'Bitaro LLC';

    if (provider !== 'resend') {
        return res.status(500).json({
            ok: false,
            error: 'Only the Resend provider is configured in this project.'
        });
    }

    if (!resendApiKey || !emailFrom) {
        return res.status(500).json({
            ok: false,
            error: 'Missing email configuration. Set RESEND_API_KEY and EMAIL_FROM.'
        });
    }

    const body = getJsonBody(req);
    const to = typeof body.to === 'string' ? body.to.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const date = typeof body.date === 'string' ? body.date.trim() : new Date().toLocaleDateString('ru-RU');
    const price = Number(body.price);

    if (!name) {
        return res.status(400).json({ ok: false, error: 'Customer name is required.' });
    }

    if (!isValidEmail(to)) {
        return res.status(400).json({ ok: false, error: 'A valid recipient email is required.' });
    }

    if (!service) {
        return res.status(400).json({ ok: false, error: 'Service name is required.' });
    }

    if (!Number.isFinite(price)) {
        return res.status(400).json({ ok: false, error: 'Service price is required.' });
    }

    const emailModel = {
        name,
        service,
        price,
        date,
        supportEmail,
        supportPhone,
        companyName
    };

    try {
        const result = await sendWithResend({
            apiKey: resendApiKey,
            from: emailFrom,
            replyTo: emailReplyTo,
            to,
            subject: subject || `Order confirmation - ${service}`,
            html: buildEmailHtml(emailModel),
            text: buildEmailText(emailModel)
        });

        return res.status(200).json({
            ok: true,
            id: result.id || null
        });
    } catch (error) {
        console.error('Email send failed:', error);
        return res.status(502).json({
            ok: false,
            error: error.message || 'Email provider request failed.'
        });
    }
};
