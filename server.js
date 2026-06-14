const express = require('express');
const QRCode = require('qrcode');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>مرحباً بك في سيرفر استضافة الـ QR Code للمطاعم والمؤسسات</h1><p>السيرفر يعمل بكفاءة العالية 100% دون انقطاع.</p>');
});

app.get('/generate', async (req, res) => {
    const urlToEncode = req.query.url;
    if (!urlToEncode) {
        return res.status(400).send('الرجاء إدخال رابط الموقع المراد تحويله لـ QR Code عبر الـ URL parameter: ?url=');
    }
    try {
        const qrCodeImage = await QRCode.toDataURL(urlToEncode);
        res.send(`<div style="text-align:center; margin-top:50px;">
                    <h2>الـ QR Code الخاص بمطعمك جاهز:</h2>
                    <img src="${qrCodeImage}" alt="QR Code" />
                    <p>رابط المنيو: <a href="${urlToEncode}" target="_blank">${urlToEncode}</a></p>
                  </div>`);
    } catch (err) {
        res.status(500).send('حدث خطأ أثناء توليد الـ QR Code');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
