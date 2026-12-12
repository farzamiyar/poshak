# پروژه پوشاکینو

## اجرا کردن پروژه
1. پروژه را از حالت فشرده خارج کنید.
2. ترمینال را در پوشه پروژه باز کنید.
3. دستور `npm install` را اجرا کنید.
4. برای اجرای پروژه دستور `npm run dev` را بزنید.

## ساخت خروجی نهایی
برای ساخت پوشه `dist` دستور زیر را اجرا کنید:

```bash
npm run build
```

## قرار دادن پروژه در GitHub
ابتدا یک repository در GitHub بسازید، سپس در ترمینال پوشه پروژه:

```bash
git init
git add .
git commit -m "Complete React clothing shop project"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

در این پروژه پوشه `dist` به‌صورت پیش‌فرض در `.gitignore` قرار دارد. اگر استاد خواسته خود پوشه dist هم داخل مخزن GitHub باشد، بعد از اجرای build آن را به‌صورت اجباری اضافه کنید:

```bash
git add -f dist
git commit -m "Add production build"
git push
```

## ساختار اصلی
- `src/components`: کامپوننت‌های جداگانه هر بخش صفحه
- `src/data/siteData.js`: اطلاعات سکشن‌ها به‌صورت آرایه‌ای از آبجکت‌ها
- فایل‌های `*.module.css`: استایل ماژولار هر کامپوننت
- `src/App.jsx`: کنار هم قرار دادن سکشن‌ها
