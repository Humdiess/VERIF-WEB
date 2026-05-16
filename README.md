# PENS Certificate Verification System

Sistem verifikasi sertifikat internal PENS yang aman dan modern, dibangun dengan Next.js 15, Supabase, dan desain premium.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-green)

## Features

- **Certificate Verification** — Verifikasi sertifikat PENS secara instan dengan ID, nomor, atau QR token
- **SHA-256 & RSA** — Cryptographic integrity and authenticity verification
- **Admin Dashboard** — Searchable, filterable table with pagination and stats
- **PDF Preview & Download** — View and download certificate PDFs
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Server Components** — Optimized data fetching with Next.js App Router

## Tech Stack

| Technology     | Purpose              |
|----------------|----------------------|
| Next.js 15     | Framework (App Router) |
| TypeScript     | Type safety          |
| Tailwind CSS 4 | Styling              |
| Framer Motion  | Animations           |
| Supabase       | Database & Storage   |
| Lucide React   | Icons                |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase project

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd verif-web

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
```

### Environment Variables

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Supabase Setup

#### 1. Create the `certificates` table

Run this SQL in the Supabase SQL Editor:

```sql
CREATE TABLE certificates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  certificate_number TEXT NOT NULL,
  cert_id TEXT NOT NULL UNIQUE,
  participant_name TEXT NOT NULL,
  role TEXT,
  event TEXT,
  status TEXT DEFAULT 'valid',
  sha256_hash TEXT,
  rsa_signature TEXT,
  qr_token TEXT,
  verification_url TEXT,
  pdf_url TEXT,
  pdf_filename TEXT,
  pdf_storage_path TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read" ON certificates
  FOR SELECT USING (true);
```

#### 2. Create the `certificates` storage bucket

1. Go to **Storage** in Supabase Dashboard
2. Create a new bucket called `certificates`
3. Set it to **Public**
4. Upload PDFs using the format: `certificates/{cert_id}.pdf`

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── page.tsx            # Admin dashboard (server)
│   │   └── admin-client.tsx    # Admin dashboard (client)
│   ├── verify/
│   │   └── [id]/
│   │       ├── page.tsx        # Verification page (server)
│   │       ├── verify-client.tsx # Verification page (client)
│   │       └── loading.tsx     # Loading state
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── loading.tsx             # Global loading
│   ├── error.tsx               # Error boundary
│   └── not-found.tsx           # 404 page
├── components/
│   ├── navbar.tsx              # Navigation bar
│   ├── footer.tsx              # Footer
│   ├── verify-form.tsx         # Verification search form
│   ├── certificate-card.tsx    # Certificate detail card
│   ├── stats-card.tsx          # Dashboard stats card
│   └── pdf-modal.tsx           # PDF preview modal
├── lib/
│   ├── supabase.ts             # Supabase client
│   └── utils.ts                # Utility functions
└── types/
    └── certificate.ts          # TypeScript types
```

## Pages

| Route          | Description                          |
|----------------|--------------------------------------|
| `/`            | Homepage with verification form      |
| `/verify/[id]` | Certificate verification result page |
| `/admin`       | Admin dashboard with certificate list |

## Deployment (Vercel)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

## Notes

- Sertifikat **dihasilkan oleh backend engine Java** — website ini **read-only**
- Admin dashboard saat ini belum memiliki autentikasi (tambahkan sesuai kebutuhan)
- Semua data sertifikat diambil dari Supabase secara real-time

## License

MIT
