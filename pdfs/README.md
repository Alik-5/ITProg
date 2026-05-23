# PDF Documents Directory

Place your PDF documents in this folder. The following PDF files are expected by the system:

## Required PDF Files

1. **qa-testing.pdf** - Методический чек-лист по QA тестированию веб-приложений (500 RUB)
2. **web-hosting.pdf** - Методическое руководство по размещению веб-сайтов и развертыванию серверной инфраструктуры (700 RUB)
3. **cloud-migration.pdf** - Методическое руководство по миграции IT-инфраструктуры в облачную среду (1500 RUB)
4. **domain-registration.pdf** - Методическое руководство по регистрации доменных имен и настройке DNS (1000 RUB)
5. **performance-optimization.pdf** - Методическое руководство по оптимизации производительности веб-сайтов (2000 RUB)
6. **devops-cicd.pdf** - Методическое руководство по базовой настройке процессов DevOps и CI/CD (2500 RUB)
7. **ssl-security.pdf** - Методическое руководство по применению SSL-сертификатов и обеспечению базовой безопасности (3000 RUB)
8. **it-documentation.pdf** - Методическое руководство по ведению IT-документации и передаче результатов проекта (3500 RUB)

## How It Works

1. User selects a service on the home page and clicks "Купить" (Buy)
2. User enters their name and email in the modal dialog
3. User clicks "Continue" which redirects to your payment provider
4. If payment is successful → user is redirected to `/payment-success.html`
   - The purchased PDF is displayed in an embedded viewer
   - Download button is available to download the PDF
5. If payment is cancelled/rejected → user is redirected to `/payment-cancel.html`
   - User sees a cancellation message
   - User can try again

## File Placement

Simply place your PDF files with the exact filenames listed above in this directory (`/pdfs/`). They will be automatically accessible when customers complete their payment.
