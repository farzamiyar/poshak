import bannerImage from "../assets/img/21.jpg";
import slide1 from "../assets/img/slide1.webp";
import slide2 from "../assets/img/slide2.webp";
import slide3 from "../assets/img/slide3.png";

export const navItems = [
  { id: 1, title: "مردانه", href: "#men" },
  { id: 2, title: "زنانه", href: "#women" },
  { id: 3, title: "بچگانه", href: "#kids" },
];

export const bannerData = {
  image: bannerImage,
  alt: "بنر فروشگاه پوشاکینو",
};

export const firstSliderData = [
  { id: 1, image: slide1, alt: "پوشاک جدید", title: "استایل تازه برای هر روز" },
  { id: 2, image: slide2, alt: "مجموعه پوشاک", title: "انتخابی برای سلیقه شما" },
  { id: 3, image: slide3, alt: "محصولات پوشاکینو", title: "با پوشاکینو متفاوت باش" },
];

export const secondSliderData = [
  { id: 1, image: slide3, alt: "پیشنهاد ویژه پوشاکینو", title: "پیشنهادهای ویژه پوشاکینو" },
  { id: 2, image: slide1, alt: "جدیدترین مدل ها", title: "جدیدترین مدل‌ها را ببینید" },
  { id: 3, image: slide2, alt: "مجموعه متنوع پوشاک", title: "تنوعی برای همه سلیقه‌ها" },
];

export const productsData = [
  { id: 1, name: "تی‌شرت ساده", category: "مردانه", price: "۳۹۰٬۰۰۰", image: slide1, alt: "تی شرت" },
  { id: 2, name: "استایل روزمره", category: "زنانه", price: "۵۲۰٬۰۰۰", image: slide2, alt: "استایل روزمره" },
  { id: 3, name: "لباس راحتی", category: "بچگانه", price: "۲۸۰٬۰۰۰", image: slide3, alt: "لباس راحتی" },
];

export const featuresData = [
  { id: 1, title: "ارسال سریع", description: "سفارش شما در کوتاه‌ترین زمان ارسال می‌شود.", icon: "🚚" },
  { id: 2, title: "ضمانت کیفیت", description: "کیفیت محصولات برای ما اهمیت دارد.", icon: "✓" },
  { id: 3, title: "پشتیبانی", description: "برای پاسخ به پرسش‌ها کنار شما هستیم.", icon: "☎" },
];
