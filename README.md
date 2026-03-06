# Ultimate React E-Commerce Capstone 🚀🛒

Salam! Bu repository mənim Front-End və Backend as a Service (BaaS) biliklərimi tam olaraq birləşdirdiyim **Yekun (Capstone) Layihəmdir**. Bu layihədə mən **React.js, Redux, Supabase, Context API və React Router** istifadə edərək həm istifadəçilər (Client), həm də idarəçilər (Admin) üçün tam funksional və canlı bir elektron ticarət platforması qurdum.

## 🌟 Layihənin Əsas Xüsusiyyətləri (Features)

### 1. Real Backend və Təhlükəsizlik (Supabase)
- **Verilənlər Bazası:** Məhsullar və kateqoriyalar `Supabase` (PostgreSQL) üzərindəki real cədvəllərdən çəkilir və idarə edilir.
- **İstifadəçi Doğrulaması (Authentication):** Müştərilər üçün tam təhlükəsiz Qeydiyyat (Register) və Giriş (Login) sistemi qurdum.

### 2. Mürəkkəb State İdarəetməsi (Redux & Context API)
- **Redux Arxitekturası:** Backend-dən (Supabase) gələn asinxron dataları idarə etmək üçün qlobal Redux `Store`, `Actions` və `Reducers` (Məhsullar və Kateqoriyalar üçün ayrı-ayrı) yazdım.
- **Context API:** Bütün tətbiq boyu qlobal olaraq işləyən Dark/Light Mode (Gecə/Gündüz rejimi) xüsusiyyətini Context API ilə tətbiq etdim.

### 3. Admin İdarəetmə Paneli (CRUD Operations)
- Sadəcə məhsul göstərməklə kifayətlənməyib, tam hüquqlu **Admin Dashboard** yaratdım.
- Administratorlar bu panel vasitəsilə yeni məhsullar/kateqoriyalar əlavə edə, mövcud olanları silə və ya redaktə edə (Update) bilərlər.

### 4. Müştəri İnterfeysi (Client UI) & Səbət Məntiqi
- Tətbiqdə istifadəçilərin alış-veriş etməsi üçün mürəkkəb **Basket (Səbət)** məntiqi mövcuddur.
- Məhsulların səhifədə dinamik və cəlbedici sürüşdürülməsi üçün xüsusi **Multiple Items Carousel** (Karusel) komponenti qurdum.
- Çoxsəhifəli naviqasiya üçün (Home, Product, Blog, Contact) `react-router-dom` tətbiq etdim.

## 📂 Layihənin Arxitekturası
- `src/utils/supabase.js` - Real verilənlər bazası (BaaS) bağlantısı.
- `src/store/` & `src/tools/` - Redux State Management arxitekturası.
- `src/pages/admin/` - Sistem administratorları üçün CRUD interfeysləri.
- `src/pages/client/` - Auth əməliyyatları (Login/Register).
- `src/pages/` - Dinamik yönləndirmə (Routing) ilə işləyən istifadəçi səhifələri.
- `src/context/` - Gecə/Gündüz rejimi kimi qlobal UI state-ləri.