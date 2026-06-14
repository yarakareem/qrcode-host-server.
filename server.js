const express = require('express');
const QRCode = require('qrcode');
const app = express();
const PORT = process.env.PORT || 3000;

// 1. صفحة منيو Leaves المطابق للصورة تماماً
app.get('/menu', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>LEAVES - Coffee & Eatery Menu</title>
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f2eb; margin: 0; padding: 0; color: #2d3436; }
            .header { background-color: #1c2e24; color: #dfc89d; text-align: center; padding: 35px 20px; border-bottom: 4px solid #dfc89d; }
            .header h1 { margin: 0; font-size: 36px; letter-spacing: 4px; font-family: 'Georgia', serif; }
            .header p { margin: 5px 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; color: #fff; opacity: 0.8; }
            .container { padding: 20px; max-width: 800px; margin: auto; }
            .category-box { background: #fff; padding: 20px; margin-bottom: 25px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-left: 5px solid #1c2e24; }
            .category-title { font-size: 20px; color: #1c2e24; font-weight: bold; border-bottom: 2px solid #dfc89d; padding-bottom: 5px; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 1px; }
            .menu-item { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; font-size: 16px; }
            .item-name { font-weight: 600; color: #1c2e24; }
            .item-dots { flex-grow: 1; border-bottom: 1px dotted #b2bec3; margin: 0 10px; }
            .item-price { font-weight: bold; color: #1c2e24; }
            .arabic-name { font-size: 13px; color: #636e72; margin-top: -2px; margin-bottom: 10px; direction: rtl; text-align: left; }
            .footer { text-align: center; padding: 30px; background-color: #1c2e24; color: #dfc89d; font-size: 13px; margin-top: 40px; }
            .footer p { margin: 5px 0; }
        </style>
    </head>
    <body>

        <div class="header">
            <h1>LEAVES</h1>
            <p>COFFEE & EATERY</p>
            <div style="font-size: 11px; margin-top: 10px; color: #dfc89d; font-style: italic;">"Good Food Good Mood"</div>
        </div>

        <div class="container">

            <div class="category-box">
                <div class="category-title">☕ COFFEE</div>
                <div class="menu-item"><span class="item-name">Espresso</span><span class="item-dots"></span><span class="item-price">40</span></div>
                <div class="menu-item"><span class="item-name">Americano</span><span class="item-dots"></span><span class="item-price">45</span></div>
                <div class="menu-item"><span class="item-name">Cappuccino</span><span class="item-dots"></span><span class="item-price">55</span></div>
                <div class="menu-item"><span class="item-name">Latte</span><span class="item-dots"></span><span class="item-price">55</span></div>
                <div class="menu-item"><span class="item-name">Mocha</span><span class="item-dots"></span><span class="item-price">60</span></div>
                <div class="menu-item"><span class="item-name">Caramel Macchiato</span><span class="item-dots"></span><span class="item-price">65</span></div>
                <div class="menu-item"><span class="item-name">Spanish Latte</span><span class="item-dots"></span><span class="item-price">60</span></div>
                <div class="menu-item"><span class="item-name">Flat White</span><span class="item-dots"></span><span class="item-price">55</span></div>
                <div class="menu-item"><span class="item-name">Cold Brew</span><span class="item-dots"></span><span class="item-price">60</span></div>
                <div class="menu-item"><span class="item-name">Affogato</span><span class="item-dots"></span><span class="item-price">65</span></div>
            </div>

            <div class="category-box">
                <div class="category-title">🍹 DRINKS</div>
                <div class="menu-item"><span class="item-name">Fresh Lemonade</span><span class="item-dots"></span><span class="item-price">40</span></div>
                <div class="menu-item"><span class="item-name">Mint Lemonade</span><span class="item-dots"></span><span class="item-price">45</span></div>
                <div class="menu-item"><span class="item-name">Iced Tea</span><span class="item-dots"></span><span class="item-price">40</span></div>
                <div class="menu-item"><span class="item-name">Orange Juice</span><span class="
