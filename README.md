# 🌍 Géorisk — Intelligence Géopolitique & Marchés

Surveillance mondiale en temps réel : événements géopolitiques, marchés financiers, actualités, avec analyse IA et export PDF.

---

## 🚀 Déploiement Netlify (5 minutes)

### 1. Clone & install
```bash
git clone <repo>
cd georisk
npm install
```

### 2. Variables d'environnement
Copier `.env.example` → `.env` :
```bash
cp .env.example .env
```

Toutes les clés sont pré-remplies dans `.env.example`.

### 3. Test local
```bash
npm run dev
# → http://localhost:3000
```

### 4. Build
```bash
npm run build
# → dossier dist/
```

### 5. Deploy Netlify

**Option A — Via CLI :**
```bash
npm install -g netlify-cli
netlify login
netlify init       # lie le repo
netlify deploy --prod
```

**Option B — Via UI Netlify :**
1. Aller sur [app.netlify.com](https://app.netlify.com)
2. "Add new site" → "Import from Git"
3. Choisir le repo
4. **Build command** : `npm run build`
5. **Publish directory** : `dist`
6. Ajouter les variables d'env (voir section ci-dessous)
7. Deploy !

### 6. Variables Netlify (Site Settings → Environment Variables)

| Variable | Valeur |
|---|---|
| `VITE_NEWS_API_KEY` | `096d887af3934671928f79cde1fd3cf6` |
| `VITE_ALPHA_VANTAGE_KEY` | `JKL4WT2WV65S5X3D` |
| `VITE_FINNHUB_KEY` | `d7ikv9hr01qn2qaueglg` |
| `VITE_MARKETAUX_KEY` | `LnOeqENl1RScSk7TJvwBytJefBdbzuyKxw0ARc09` |
| `VITE_SUPABASE_URL` | `https://uekxgkhwmguowqxrupmo.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `sb_publishable_msyvw1sNM9f2jN1JsuXoDw_w0iNcYHl` |
| `VITE_PAYPAL_CLIENT_ID` | `AZWcTCfPU733A0YAhZjIn1frav3uya7KsakreMIOgkd8-pdQW8IoJKXYsyz61US7lS2IPBA6HVsaNpP4` |
| `VITE_PAYPAL_PLAN_ETUDIANT` | `P-3MK9227002692061HNHSUWFQ` |
| `VITE_PAYPAL_PLAN_PRO` | `P-41C285369M364901XNHSUXKY` |
| `VITE_PAYPAL_PLAN_ULTRA` | `P-06F063120B330563HNHSUYPQ` |

---

## 🗄️ Setup Supabase

### Tables SQL à créer (Supabase Dashboard → SQL Editor) :

```sql
-- Table profils utilisateurs
create table users_profiles (
  id uuid primary key references auth.users(id),
  email text,
  plan text default 'trial',
  trial_end timestamptz,
  devices_used int default 1,
  max_devices int default 1,
  paypal_subscription_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS
alter table users_profiles enable row level security;
create policy "Users can read own profile" on users_profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on users_profiles
  for update using (auth.uid() = id);
create policy "Service role full access" on users_profiles
  for all using (true);

-- Table markers (cache API)
create table markers (
  id text primary key,
  lat float8,
  lng float8,
  title text,
  description text,
  category text,
  risk_level text,
  source text,
  url text,
  sentiment float8,
  price float8,
  change float8,
  timestamp timestamptz default now(),
  country text,
  symbol text
);

-- Table news
create table news_articles (
  id text primary key,
  title text,
  description text,
  url text,
  source text,
  published_at timestamptz,
  category text,
  risk_level text,
  created_at timestamptz default now()
);

-- Realtime activé sur markers
alter publication supabase_realtime add table markers;
```

---

## 🏗️ Architecture

```
georisk/
├── src/
│   ├── components/
│   │   ├── Header.tsx       # Fixed top bar
│   │   ├── Sidebar.tsx      # Filtres + news list
│   │   ├── MapView.tsx      # Carte Leaflet
│   │   ├── ReportIA.tsx     # Panel IA + PDF
│   │   ├── AbosPaypal.tsx   # Modal abonnements
│   │   ├── AuthModal.tsx    # Connexion/inscription
│   │   └── ErrorBoundary.tsx
│   ├── hooks/
│   │   ├── useAuth.ts       # Auth Supabase
│   │   └── useNews.ts       # Données + realtime
│   ├── utils/
│   │   ├── fetchAPIs.ts     # GDELT/Finnhub/Marketaux/Alpha
│   │   ├── pdfGen.ts        # Export jsPDF
│   │   └── supabaseClient.ts
│   ├── pages/
│   │   └── Admin.tsx        # /admin
│   └── types/news.ts        # Types TypeScript
├── netlify/functions/
│   └── news-cron.ts         # Cron @hourly
└── netlify.toml
```

---

## 🔐 Accès Admin

URL : `/admin`
Identifiants : `admin` / `georisk123`

---

## 💰 Plans

| Plan | Prix | Appareils | Plan ID PayPal |
|------|------|-----------|----------------|
| Étudiant | 9€/mois | 1 | `P-3MK9227002692061HNHSUWFQ` |
| Pro | 29€/mois | 3 | `P-41C285369M364901XNHSUXKY` |
| Ultra | 79€/mois | 10 | `P-06F063120B330563HNHSUYPQ` |

Essai gratuit 3 jours sans CB.

---

## 🛠️ Stack

- **React 18** + **Vite** + **TypeScript strict**
- **Tailwind CSS** (dark/light, responsive)
- **React-Leaflet** — carte interactive
- **Supabase** — auth + realtime + BDD
- **PayPal JS SDK** — abonnements récurrents
- **Anthropic SDK** — analyse IA streaming
- **jsPDF** — export rapport
- **Netlify Functions** — cron APIs
- **react-hot-toast** — notifications

---

*Géorisk — © 2024. Données à titre informatif uniquement.*
