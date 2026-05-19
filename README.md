# Bitaro LLC - Professional IT Services Platform

## 📋 Project Description

**Bitaro LLC** is a modern, professional web platform for IT services with **direct purchase flow**. Built with pure HTML, CSS, and JavaScript (no frameworks), this responsive website provides a complete solution to present services with **automatic email notifications** and **payment gateway integration**.

### Key Features:

✅ **8 Professional IT Services** - Each with individual pricing and buy buttons
✅ **Direct Purchase System** - Simple name/email capture modal
✅ **Automatic Email Notifications** - Confirmation emails sent instantly
✅ **Payment Redirect** - Redirects customers to your payment gateway
✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
✅ **Beautiful Animations** - Smooth transitions and professional visual effects
✅ **Russian Language** - Fully localized interface in Russian
✅ **Easy Integration** - Just add your payment URL and email service

---

## 🎨 Design & Animations

### Color Scheme
- **Primary**: Cyan Blue (#00d4ff)
- **Secondary**: Purple (#7c3aed)
- **Tertiary**: Pink (#ec4899)
- **Accent**: Amber (#f59e0b)
- **Background**: Dark Blue Gradient

### Animation Features
- **Floating geometric shapes** in hero section
- **Service card hover effects** with scale and shadow
- **Smooth page scroll animations**
- **Modal animations** with scale transitions
- **Success animations** with checkmark
- **Button press effects** and ripple animations
- **Navigation menu transitions**
- **Icon spinning effects** (logo)

---

## 📁 Project Structure

```
ITProg/
├── index.html              # Main landing page
├── profile.html            # User profile & dashboard
├── css/
│   └── styles.css         # Complete styling with animations
├── js/
│   └── script.js          # All functionality & logic
├── assets/                # Directory for future assets
└── README.md              # This file
```

---

## 🌐 Services Offered

1. **Регистрация Доменов и DNS** (Domain Registration & DNS)
   - Domain name registration
   - DNS configuration
   - Technical support

2. **Размещение и Инфраструктура** (Web Hosting & Infrastructure)
   - Reliable web hosting
   - Scalability
   - Backup services

3. **QA Тестирование Веб-приложений** (QA Testing)
   - Automated testing
   - Manual testing
   - Reporting and analysis

4. **Миграция в Облако** (Cloud Migration)
   - Migration planning
   - Secure data transfer
   - Support and monitoring

5. **SSL Сертификаты и Безопасность** (SSL & Security)
   - SSL/TLS certificates
   - Data encryption
   - Threat protection

6. **DevOps и CI/CD** (DevOps & CI/CD)
   - Continuous integration
   - Automated deployment
   - Monitoring and logging

7. **Оптимизация Производительности** (Performance Optimization)
   - Performance analysis
   - Code optimization
   - Caching and CDN

8. **IT Документация и Передача** (IT Documentation)
   - Detailed documentation
   - Technical descriptions
   - Project delivery package

---

## 💰 Pricing Plans

### Plan Details (in Russian Rubles)

| Feature | Starter | Professional | Enterprise |
|---------|---------|--------------|------------|
| Monthly Price | ₽9,900 | ₽26,500 | ₽66,300 |
| Domain Registration | ✓ | ✓ | ✓ |
| Web Hosting | ✓ | ✓ | ✓ |
| QA Testing | ✗ | ✓ | ✓ |
| Cloud Migration | ✗ | ✗ | ✓ |
| SSL Certificates | ✓ | ✓ | ✓ |
| DevOps & CI/CD | ✗ | ✓ | ✓ |
| Performance Optimization | ✗ | ✓ | ✓ |
| 24/7 Premium Support | ✗ | ✓ | ✓ |
| Custom Solutions | ✗ | ✗ | ✓ |

---

## 🔧 Technical Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Advanced styling with gradients and animations
- **JavaScript (ES6+)** - Vanilla JS for all functionality
- **LocalStorage API** - Client-side data persistence

### Features Implemented
- Responsive grid layouts
- CSS animations and transitions
- Modal dialogs for purchases
- Form validation
- User authentication (local)
- Purchase history tracking
- Profile management
- Tab-based navigation

---

## 🛒 Purchase & Payment Flow

### Step-by-Step Process:

1. **Browse Services** - User selects a service package
2. **Open Purchase Modal** - Click "Buy Now" button
3. **Fill User Information** - Enter name, email, and payment method
4. **Payment Integration** - Redirect to payment gateway
5. **Order Confirmation** - Email notification sent to customer
6. **Profile Update** - Purchase added to user's history
7. **Future Access** - View purchase history in profile dashboard

### Payment Methods Supported:
- Credit Card (Кредитная карта)
- Yandex.Kassa (Яндекс.Касса)
- Sberbank (Сбербанк)
- Bank Transfer (Банковский перевод)

---

## 📧 Email Integration

### How to Set Up Email Service:

The platform includes placeholders for email service integration. To enable automatic email notifications:

1. **Choose an Email Service Provider:**
   - SendGrid
   - Mailgun
   - AWS SES
   - Microsoft Graph
   - Your own email server

2. **Update the Email Endpoint:**
   - Open `js/script.js`
   - Find the comment: `// ==================== EMAIL SERVICE INTEGRATION ====================`
   - Replace `[INSERT_YOUR_EMAIL_SERVICE_ENDPOINT_HERE]` with your service URL
   - Add your API key/authorization header

3. **Test Email Delivery:**
   - Complete a test purchase
   - Check email inbox for confirmation

### Email Template Included:
- Service name
- Order ID
- Purchase amount
- Payment method
- Order date

---

## 💳 Payment Gateway Integration

### How to Set Up Payment Processing:

The platform supports multiple payment gateways. To enable payments:

1. **Choose a Payment Provider:**
   - Yandex.Kassa (Яндекс.Касса)
   - Sberbank eCommerce
   - Stripe
   - PayPal
   - Any other gateway with API

2. **Update the Payment URL:**
   - Open `js/script.js`
   - Find the comment: `// ==================== PAYMENT GATEWAY INTEGRATION ====================`
   - Replace `[INSERT_YOUR_PAYMENT_GATEWAY_URL_HERE]` with your gateway URL
   - Uncomment the redirect line if using external gateway

3. **Configure Payment Parameters:**
   - Amount (automatically calculated)
   - Customer email
   - Service name
   - Order ID

### Example Configuration:
```javascript
// For Yandex Kassa:
const PAYMENT_GATEWAY_URL = 'https://yandex.kassa.com/pay/YOUR_SHOP_ID';

// For Sberbank:
const PAYMENT_GATEWAY_URL = 'https://securepayments.sberbank.ru/payment/reception/commonOperation/params/';

// For Stripe:
const PAYMENT_GATEWAY_URL = 'https://checkout.stripe.com/pay/YOUR_SESSION_ID';
```

---

## 📊 Project Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    Bitaro LLC Web Platform                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                   Frontend (HTML/CSS/JS)                 │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │              index.html (Landing Page)             │ │ │
│  │  │  • Hero Section with Animations                    │ │ │
│  │  │  • 8 Services Display                              │ │ │
│  │  │  • Pricing Plans (3 tiers)                         │ │ │
│  │  │  • Contact Section                                 │ │ │
│  │  │  • Purchase Modal                                  │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │            profile.html (User Dashboard)           │ │ │
│  │  │  • User Information                                │ │ │
│  │  │  • Account Overview (Stats)                        │ │ │
│  │  │  • Purchase History                                │ │ │
│  │  │  • Settings Management                             │ │ │
│  │  │  • Data Management                                 │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         css/styles.css (Styling & Animations)      │ │ │
│  │  │  • Responsive Design                               │ │ │
│  │  │  • Gradient Backgrounds                            │ │ │
│  │  │  • Smooth Animations & Transitions                 │ │ │
│  │  │  • Mobile Responsive Layout                        │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         js/script.js (Application Logic)           │ │ │
│  │  │  • User Authentication (Local)                     │ │ │
│  │  │  • Purchase Processing                             │ │ │
│  │  │  • LocalStorage Management                         │ │ │
│  │  │  • Modal Handling                                  │ │ │
│  │  │  • Form Validation                                 │ │ │
│  │  │  • Email Integration                               │ │ │
│  │  │  • Payment Gateway Integration                     │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                 Browser LocalStorage                     │ │
│  │                                                           │ │
│  │  ┌─────────────────────┐     ┌─────────────────────┐   │ │
│  │  │  bitaro_user        │     │  bitaro_purchases   │   │ │
│  │  │  ─────────────────  │     │  ──────────────────  │   │ │
│  │  │  • name             │     │  • service_name     │   │ │
│  │  │  • email            │     │  • price            │   │ │
│  │  │  • phone            │     │  • date             │   │ │
│  │  │  • company          │     │  • payment_method   │   │ │
│  │  │  • joinDate         │     │  • status           │   │ │
│  │  │  • notifications    │     │  • order_id         │   │ │
│  │  └─────────────────────┘     └─────────────────────┘   │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │            External Integrations (To Configure)          │ │
│  │                                                           │ │
│  │  ┌──────────────────┐  ┌──────────────────────────────┐ │ │
│  │  │ Payment Gateway  │  │   Email Service Provider    │ │ │
│  │  │ ────────────────│  │ ──────────────────────────── │ │ │
│  │  │ • Yandex Kassa  │  │ • SendGrid                   │ │ │
│  │  │ • Sberbank      │  │ • Mailgun                    │ │ │
│  │  │ • Stripe        │  │ • AWS SES                    │ │ │
│  │  │ • PayPal        │  │ • Microsoft Graph            │ │ │
│  │  └──────────────────┘  └──────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

                    USER INTERACTION FLOW

┌──────────────┐
│  User Visits │
│  index.html  │
└──────┬───────┘
       │
       ▼
┌─────────────────────┐
│ Browse Services &   │
│ View Pricing Plans  │
└──────┬──────────────┘
       │
       ▼
   ┌───────┐
   │ Buys? │
   └───┬───┘
       │
    ┌──┴──┐
    │     │
   YES   NO
    │     └─► Exit
    │
    ▼
┌──────────────────────┐
│ Open Purchase Modal  │
│ Enter Information    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Process Payment      │
│ (External Gateway)   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Payment Successful?  │
└────┬────────┬────────┘
     │        │
    YES       NO ─► Return to Modal
     │
     ▼
┌──────────────────────┐
│ Save Purchase Record │
│ (LocalStorage)       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Send Confirmation    │
│ Email to Customer    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Show Success Modal   │
│ & Redirect to Profile│
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ User Profile Page    │
│ • View History       │
│ • Manage Settings    │
└──────────────────────┘
```

---

## 🚀 Getting Started

### Installation:
1. Extract/clone the project files
2. Ensure all files are in the same directory structure:
   ```
   ITProg/
   ├── index.html
   ├── profile.html
   ├── css/styles.css
   ├── js/script.js
   └── README.md
   ```

### Running the Application:
1. **Option 1: Direct File Opening**
   - Double-click `index.html` to open in browser

2. **Option 2: Local Server (Recommended)**
   - Windows: Use Python or any local server
   - Command: `python -m http.server 8000`
   - Access: `http://localhost:8000`

3. **Option 3: With VS Code**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

---

## 🎯 Features Breakdown

### Landing Page (index.html)
- **Navigation Bar** with smooth scroll and responsive menu
- **Hero Section** with animated geometric shapes
- **Services Showcase** with 8 professional IT services
- **Pricing Tiers** with featured plan highlighting
- **Contact Information** with service details
- **Purchase Modals** for transaction initiation
- **Success Modal** with confirmation animation

### User Profile (profile.html)
- **User Dashboard** with personalized information
- **Account Overview** showing statistics and tier
- **Purchase History** with detailed order information
- **Settings Management** for user preferences
- **Data Management** options including clear/reset

### Styling (css/styles.css)
- **2000+ lines** of professional CSS
- **Responsive breakpoints** for all devices
- **Advanced animations** and transitions
- **Gradient backgrounds** for modern look
- **CSS Grid & Flexbox** for layouts
- **Custom scrollbar styling**

### Functionality (js/script.js)
- **LocalStorage API** for persistent data
- **Form validation** with email regex
- **Modal management** system
- **User authentication** (local storage based)
- **Purchase tracking** system
- **Payment processing** hooks
- **Email notification** framework
- **Tab switching** functionality
- **Responsive navigation** with hamburger menu

---

## 🔐 Security Notes

- Data is stored locally in browser (not on server)
- No backend server required for basic functionality
- Payment processing integrates with external secure gateways
- Email sending through authorized service providers
- Implement proper authentication when adding backend

---

## 📱 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎨 Customization Guide

### Change Colors:
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #00d4ff;      /* Change cyan */
    --secondary-color: #7c3aed;    /* Change purple */
    --tertiary-color: #ec4899;     /* Change pink */
    --accent-color: #f59e0b;       /* Change amber */
}
```

### Update Services:
Edit the services grid in `index.html` to add/modify services

### Adjust Pricing:
Modify the pricing cards in the pricing section with new prices

### Add New Features:
- Add new modal dialogs for additional functionality
- Extend JavaScript functions for new interactions
- Update CSS with new animations

---

## 📞 Support & Maintenance

For issues or questions:
1. Check console for JavaScript errors (F12)
2. Verify all files are in correct locations
3. Clear browser cache and reload
4. Check browser console for validation errors

---

## 📄 License

This project is created for Bitaro LLC and is proprietary software.

---

## 👨‍💻 Developer Information

**Project Type:** Web Application
**Technology:** HTML5, CSS3, JavaScript ES6+
**Version:** 1.0.0
**Creation Date:** 2026
**Language:** Russian (Русский)
**Currency:** Russian Ruble (₽)

---

## 🌟 Key Highlights

✨ **Professional Design** - Modern and clean UI
✨ **Smooth Animations** - Engaging user experience
✨ **Responsive Layout** - Works on all devices
✨ **Easy to Customize** - Well-organized code
✨ **Payment Ready** - Integration placeholders
✨ **Email Support** - Automated notifications
✨ **User Profiles** - Complete dashboard system
✨ **Local Persistence** - Data saved automatically

---

**Thank you for using Bitaro LLC Professional IT Services Platform!**

For more information, visit: https://bitaro.com (when available)
