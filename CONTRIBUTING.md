# مشارکت در VitaForge

از گزارش خطا، پیشنهاد و Pull Request استقبال می‌شود.

## آماده‌سازی

```bash
npm install
npm run setup
npm run dev
```

## کنترل کیفیت

پیش از ارسال تغییرات، این بررسی‌ها باید موفق باشند:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

تغییرات را کوچک و متمرکز نگه دارید، برای رفتار جدید آزمون بنویسید و در توضیح Pull Request اثر تغییر و روش بررسی آن را ذکر کنید. هیچ دادهٔ سلامت واقعی، فایل محیطی، کلید API یا خروجی پشتیبان را در Issue یا Commit قرار ندهید.
