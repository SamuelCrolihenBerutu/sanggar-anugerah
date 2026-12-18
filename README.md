# Sanggar Anugerah

Website etalase seni ukir & seni rupa (Next.js 15, TypeScript, Tailwind v4).

## Menjalankan
1. Install Node.js 20+ (https://nodejs.org)
2. `npm install`
3. `npm run dev` lalu buka http://localhost:3000
4. Produksi: `npm run build` lalu `npm start`

## Yang perlu diganti
- `src/data/site.ts`: nomor WhatsApp, alamat, peta, sosmed, URL
- `src/data/artworks.ts`: daftar karya (isi `image: "/images/nama.jpg"`)
- Foto karya: simpan di `public/images/`
- Logo: `src/components/Logo.tsx`

## Deploy
Push ke GitHub, import di vercel.com, Deploy.
