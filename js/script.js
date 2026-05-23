// ==================== GLOBAL VARIABLES ====================
let currentBuyService = '';
let currentBuyPrice = 0;
let currentBuyPdf = '';

// ==================== CONFIGURATION ====================
// Replace this with your real payment link.
const PAYMENT_REDIRECT_URL = 'http://localhost:10000/payment-success';

// Configure your payment provider to redirect successful payments to:
// https://your-domain.com/payment-success.html
// Configure failed or cancelled payments to redirect to:
// https://your-domain.com/payment-cancel.html

const PENDING_ORDER_STORAGE_KEY = 'bitaro_pending_order';

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeModals();
    initializePaymentStatusPage();
});

// ==================== NAVIGATION ====================
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.classList.toggle('active');
            }
        });
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');

            if (hamburger && navMenu) {
                const navbar = document.querySelector('.navbar');
                if (navbar) {
                    navbar.classList.remove('active');
                }
            }
        });
    });
}

// ==================== BUY SERVICE FUNCTIONALITY ====================
function buyService(serviceName, price, pdfFile) {
    currentBuyService = serviceName;
    currentBuyPrice = price;
    currentBuyPdf = pdfFile;

    document.getElementById('modalService').textContent = serviceName;
    document.getElementById('modalPrice').textContent = 'RUB ' + price.toLocaleString('ru-RU');

    openModal('buyModal');

    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
}

function processBuyRequest() {
    const userName = document.getElementById('userName').value.trim();
    const userEmail = document.getElementById('userEmail').value.trim();

    if (!userName) {
        alert('Please enter your full name.');
        return;
    }

    if (!userEmail) {
        alert('Please enter your email.');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
        alert('Please enter a valid email address.');
        return;
    }

    if (!PAYMENT_REDIRECT_URL || PAYMENT_REDIRECT_URL.includes('[INSERT_')) {
        alert('Payment link is not configured yet. Update PAYMENT_REDIRECT_URL in js/script.js.');
        return;
    }

    const submitButton = document.querySelector('#buyForm .btn-buy');
    const originalButtonText = submitButton ? submitButton.textContent : '';

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Redirecting...';
    }

    const orderData = {
        orderId: createOrderId(),
        name: userName,
        email: userEmail,
        service: currentBuyService,
        price: currentBuyPrice,
        pdfFile: currentBuyPdf,
        date: new Date().toLocaleDateString('ru-RU')
    };

    savePendingOrder(orderData);
    closeModal('buyModal');
    window.location.href = PAYMENT_REDIRECT_URL;

    if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText || 'Continue';
    }
}


function savePendingOrder(orderData) {
    localStorage.setItem(PENDING_ORDER_STORAGE_KEY, JSON.stringify(orderData));
}

function loadPendingOrder() {
    const rawValue = localStorage.getItem(PENDING_ORDER_STORAGE_KEY);
    if (!rawValue) {
        return null;
    }

    try {
        return JSON.parse(rawValue);
    } catch (error) {
        console.error('Pending order parse failed:', error);
        return null;
    }
}

function clearPendingOrder() {
    localStorage.removeItem(PENDING_ORDER_STORAGE_KEY);
}

function createOrderId() {
    return `order_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function initializePaymentStatusPage() {
    const pageType = document.body ? document.body.dataset.page : '';

    if (pageType === 'payment-success') {
        handlePaymentSuccessPage();
    }

    if (pageType === 'payment-cancel') {
        handlePaymentCancelPage();
    }
}

async function handlePaymentSuccessPage() {
    const orderData = loadPendingOrder();
    const titleElement = document.getElementById('paymentStatusTitle');
    const textElement = document.getElementById('paymentStatusText');
    const pdfViewerElement = document.getElementById('pdfViewer');
    const pdfDownloadBtn = document.getElementById('pdfDownloadBtn');

    if (!orderData) {
        setPaymentStatus(
            titleElement,
            textElement,
            'Payment confirmed, but no pending order was found.',
            'The payment succeeded, but this browser does not have the original order details anymore. Start a new order if you need to access your document again.'
        );
        return;
    }

    setPaymentStatus(
        titleElement,
        textElement,
        'Payment succeeded!',
        `Thank you for purchasing "${orderData.service}". Your document is ready below.`
    );

    // Setup PDF viewer and download button
    if (pdfViewerElement && pdfDownloadBtn) {
        const pdfPath = `pdfs/${orderData.pdfFile}`;
        
        // Set up PDF viewer (embedded)
        pdfViewerElement.innerHTML = `<iframe src="${pdfPath}" style="width: 100%; height: 600px; border: 1px solid #ddd; border-radius: 8px;"></iframe>`;
        
        // Set up download button
        pdfDownloadBtn.href = pdfPath;
        pdfDownloadBtn.download = orderData.pdfFile;
        pdfDownloadBtn.style.display = 'block';
    }

    clearPendingOrder();
}

function handlePaymentCancelPage() {
    clearPendingOrder();

    const titleElement = document.getElementById('paymentStatusTitle');
    const textElement = document.getElementById('paymentStatusText');

    setPaymentStatus(
        titleElement,
        textElement,
        'Payment was not completed.',
        'Your payment was rejected, cancelled, or failed. You can try again or contact support if you have questions.'
    );
}

function setPaymentStatus(titleElement, textElement, title, text) {
    if (titleElement) {
        titleElement.textContent = title;
    }

    if (textElement) {
        textElement.textContent = text;
    }
}

// ==================== MODAL FUNCTIONS ====================
function initializeModals() {
    const modals = document.querySelectorAll('.modal');

    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    });

    window.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function closeSuccessModal() {
    closeModal('successModal');
}

// ==================== SMOOTH SCROLL ANIMATION ====================
document.addEventListener('DOMContentLoaded', function () {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .info-item, .status-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// ==================== RESPONSIVE HAMBURGER ====================
window.addEventListener('resize', function () {
    const navbar = document.querySelector('.navbar');
    if (window.innerWidth > 768 && navbar) {
        navbar.classList.remove('active');
    }
});

console.log('Bitaro LLC platform loaded');
console.log('Orders now redirect to payment first and send email only after payment success.');
