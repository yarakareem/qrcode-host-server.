const express = require('express');
const QRCode = require('qrcode');
const app = express();
const PORT = process.env.PORT || 3000;

// 1. المنيو الحقيقي لمطعم ليفز
const menuHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LEAVES - Coffee & Eatery Menu</title>
    <style>
        body { font-family: sans-serif; background-color: #f5f2eb; margin: 0; padding: 0; color: #2d3436; }
        .header { background-color: #1c2e24; color: #dfc89d; text-align: center; padding: 30px; border-bottom: 4px solid #dfc89d; }
        .header h1 { margin: 0; font-size: 32px; letter-spacing: 3px; }
        .container { padding: 20px; max-width: 600px; margin: auto; }
        .category-box { background: #fff; padding: 15px; margin-bottom: 20px; border-radius: 8px; border-left: 5px solid #1c2e24; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
        .category-title { font-size: 18px; color: #1c2e24; font-weight: bold; border-bottom: 2px solid #dfc89d; padding-bottom: 5px; margin-bottom: 15px; }
        .menu-item { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 16px; font-weight: bold; }
        .item-dots { flex-grow: 1; border-bottom: 1px dotted #b2bec3; margin: 0 10px; }
        .arabic-name { font-size: 13px; color: #636e72; margin-top: -5px; margin-bottom: 10px; text-align: right; direction: rtl; }
        .footer { text-align: center; padding: 20px; background-color: #1c2e24; color: #dfc89d; font-size: 13px; margin-top: 30px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>LEAVES</h1>
        <p>COFFEE & EATERY</p>
    </div>
    <div class="container">
        <div class="category-box">
            <div class="category-title">☕ COFFEE</div>
            <div class="menu-item"><span>Espresso</span><span class="item-dots"></span><span>40</span></div>
            <div class="menu-item"><span>Americano</span><span class="item-dots"></span><span>45</span></div>
            <div class="menu-item"><span>Cappuccino</span><span class="item-dots"></span><span>55</span></div>
            <div class="menu-item"><span>Latte</span><span class="item-dots"></span><span>55</span></div>
            <div class="menu-item"><span>Spanish Latte</span><span class="item-dots"></span><span>60</span></div>
        </div>
        <div class="category-box">
            <div class="category-title">🍽️ MAIN DISHES</div>
            <div class="menu-item"><span>Grilled Chicken Pasta</span><span class="item-dots"></span><span>95</span></div>
            <div class="arabic-name">باستا دجاج مشوي بالكريمة</div>
            <div class="menu-item"><span>Beef Burger</span><span class="item-dots"></span><span>95</span></div>
            <div class="arabic-name">برجر لحم بقري</div>
            <div class="menu-item"><span>Club Sandwich</span><span class="item-dots"></span><span>80</span></div>
            <div class="arabic-name">كلوب ساندويتش</div>
        </div>
        <div class="category-box">
            <div class="category-title">🍰 DESSERTS</div>
            <div class="menu-item"><span>Cheesecake</span><span class="item-dots"></span><span>55</span></div>
            <div class="arabic-name">تشيز كيك</div>
            <div class="menu-item"><span>Tiramisu</span><span class="item-dots"></span><span>60</span></div>
            <div class="arabic-name">تيراميسو</div>
        </div>
    </div>
    <div class="footer">
        <p>📍 Cairo, Egypt | 📸 @leaves.cafe</p>
    </div>
</body>
</html>
`;

// صفحة المنيو
app.get('/menu', (req, res) => {
    res.send(menuHTML);
});

// الصفحة الرئيسية لتوليد الـ QR
app.get('/', (req, res) => {
    res.send(`
    <div style="text-align:center; font-family:Arial; margin-top:50px; direction:rtl;">
        <h1 style="color: #1c2e24;">مرحباً بك في سيرفر QR Code لـ LEAVES 🚀</h1>
        <p style="color: #7f8c8d;">اضغط على الزر أدناه لتوليد الكود الخاص بالمنيو الإلكتروني حياً:</p>
        <br>
        <a href="/generate?url=${req.protocol}://${req.get('host')}/menu" style="background:#1c2e24; color:#dfc89d; padding:12px 25px; text-decoration:none; border-radius:25px; font-weight:bold;">توليد ومسح الـ QR Code لمنيو LEAVES</a>
    </div>
    `);
});

// تابع توليد الـ QR ديناميكياً
app.get('/generate', async (req, res) => {
    const urlToEncode = req.query.url;
    if (!urlToEncode) return res.status(400).send('الرجاء إدخال رابط الـ URL');
    try {
        const qrCodeImage = await QRCode.toDataURL(urlToEncode);
        res.send(`
        <div style="text-align:center; font-family:Arial; margin-top:50px; direction:rtl;">
            <h2 style="color: #1c2e24;">الـ QR Code لمطعم LEAVES جاهز 🎉</h2>
            <p style="color: #7f8c8d;">امسح الكود بالهاتف لتصفح المنيو المربوط بالسيرفر السحابي:</p>
            <div style="margin:30px;"><img src="${qrCodeImage}" style="width:250px; border:4px solid #1c2e24; padding:10px; border-radius:10px;" /></div>
            <p>رابط المعاينة المباشر: <a href="${urlToEncode}" target="_blank" style="color: #1c2e24; font-weight: bold;">${urlToEncode}</a></p>
            <br>
            <a href="/" style="color:#7f8c8d; text-decoration:none;">← العودة للرئيسية</a>
        </div>`);
    } catch (err) {
        res.status(500).send('حدث خطأ أثناء توليد الـ QR Code');
    }
});

app.listen(PORT, () => {
    console.log('Server is running');
});
