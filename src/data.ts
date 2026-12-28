export type Lang = 'en' | 'id';
export type Category = 'all' | 'quant' | 'ai' | 'apps' | 'craft';

export interface BiText {
  en: string;
  id: string;
}

export interface LinkItem {
  label: BiText;
  url: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<Category, 'all'>;
  title: BiText;
  short: BiText;
  metric: string;
  image: string;
  imageAlt: BiText;
  imageFit?: 'cover' | 'contain';
  imageBg?: 'light' | 'dark';
  summary: BiText;
  stack: string[];
  links: LinkItem[];
  secondaryImage?: string;
  secondaryCaption?: BiText;
  togglePrimaryLabel?: BiText;
  toggleSecondaryLabel?: BiText;
}

export interface ExpItem {
  id: string;
  org: string;
  role: BiText;
  period: BiText;
  detail: BiText;
  image: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: 'light' | 'dark';
  stack: string[];
  links: LinkItem[];
}

export const UI = {
  role: {
    en: 'Quantitative Systems, AI & Software Engineer',
    id: 'Quantitative Systems, AI & Software Engineer',
  },
  location: {
    en: 'Depok, Indonesia',
    id: 'Depok, Indonesia',
  },
  intro: {
    en: 'Independent builder working across quantitative finance research, applied econometrics, local AI tooling, offline-first software, native audio, and games.',
    id: 'Builder independen yang mengerjakan riset kuantitatif, ekonometrika terapan, AI lokal, aplikasi offline-first, audio native, dan game.',
  },
  introSub: {
    en: 'Hover or tap any row to inspect the real artifact, metrics, and source links.',
    id: 'Arahkan kursor atau ketuk baris mana pun untuk melihat visual asli, metrik, dan tautannya.',
  },
  filters: {
    all: { en: 'All', id: 'Semua' },
    quant: { en: 'Quant & Data', id: 'Quant & Data' },
    ai: { en: 'AI & Systems', id: 'AI & Sistem' },
    apps: { en: 'Apps & Web', id: 'Aplikasi & Web' },
    craft: { en: 'Audio, Games & UI', id: 'Audio, Game & UI' },
  },
  sections: {
    quant: { en: 'Quant & Data', id: 'Quant & Data' },
    ai: { en: 'AI & Systems', id: 'AI & Sistem' },
    apps: { en: 'Apps & Web', id: 'Aplikasi & Web' },
    craft: { en: 'Audio, Games & UI', id: 'Audio, Game & UI' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    stack: { en: 'Stack', id: 'Stack' },
    elsewhere: { en: 'Elsewhere', id: 'Tautan' },
  },
  previewHint: {
    en: 'Selected artifact',
    id: 'Karya terpilih',
  },
  togglePbo: {
    en: 'View 5-Gate PBO audit',
    id: 'Lihat audit PBO 5-Gate',
  },
  toggleEquity: {
    en: 'View 17Y equity curve',
    id: 'Lihat kurva ekuitas 17 thn',
  },
  close: {
    en: 'Close',
    id: 'Tutup',
  },
  footer: {
    en: 'Built with Vite and TypeScript. Zero trackers, static assets only.',
    id: 'Dibangun dengan Vite dan TypeScript. Tanpa pelacak, murni statis.',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mabc',
    category: 'quant',
    title: {
      en: 'Hard to Fool Across Assets (MABC)',
      id: 'Hard to Fool Across Assets (MABC)',
    },
    short: {
      en: 'Gold+Crypto orthogonality, dynamic sizing & real-lot audit',
      id: 'Ortogonalitas Gold+Crypto, sizing dinamis & audit lot riil',
    },
    metric: '1.095B ticks',
    image: '/img/mabc.webp',
    imageAlt: {
      en: '7-year MABC multi-asset equity and drawdown versus passive 50/50 Gold and Crypto',
      id: 'Kurva ekuitas dan drawdown 7 tahun MABC dibanding 50/50 pasif Emas dan Kripto',
    },
    imageFit: 'contain',
    imageBg: 'light',
    secondaryImage: '/img/mabc-trap.webp',
    secondaryCaption: {
      en: 'Double volatility-scaling trap (MM1/MM2/MM4) vs. Conviction Breadth sizing (MM3: +2.33 vs. +0.94 base Sharpe across 9/9 neighbors)',
      id: 'Jebakan double vol-scaling (MM1/MM2/MM4) vs. Conviction Breadth (MM3: Sharpe +2,33 vs. +0,94 di 9/9 tetangga parameter)',
    },
    togglePrimaryLabel: {
      en: 'View 7Y blend equity',
      id: 'Lihat ekuitas 7 thn',
    },
    toggleSecondaryLabel: {
      en: 'View Vol-Scaling Trap',
      id: 'Lihat jebakan Vol-Scaling',
    },
    summary: {
      en: 'Series No. 3 monograph integrating systematic Gold (309.4M ticks) and Crypto (785.6M ticks) across 1.095 billion real bid-ask ticks (daily corr +0.085). Proves why textbook vol/Kelly overlays invert risk on already vol-targeted sleeves while causal Conviction Sizing (MM3) reaches Sharpe +1.72 (+13.69% CAGR, -7.2% MaxDD, Calmar 1.89, 99.8% 3Y win rate) and maps real-lot quantization from $2.5k to $100k.',
      id: 'Monograf Seri No. 3 yang menggabungkan Emas sistematis (309,4 juta tick) dan Kripto (785,6 juta tick) pada 1,095 miliar tick riil (korelasi harian +0,085). Membuktikan jebakan double vol-scaling sementara Conviction Sizing (MM3) mencapai Sharpe +1,72 (CAGR +13,69%, MaxDD -7,2%, Calmar 1,89, 99,8% peluang menang 3 thn) beserta audit lot riil $2,5k-$100k.',
    },
    stack: ['Python', 'Numba', 'Multi-Asset', 'Dynamic Sizing', 'Real-Lot Audit', '5-Gate Seal'],
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mabc-research' },
      { label: { en: 'Free 2-Page Sample', id: 'Sampel 2 Hal Gratis' }, url: 'https://github.com/stim-blip/mabc-research/blob/main/MABC_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph ($29)', id: 'Monograf Penuh ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-multi-asset' },
    ],
  },
  {
    id: 'mpcs',
    category: 'quant',
    title: {
      en: 'Hard to Fool in Crypto (MPCS)',
      id: 'Hard to Fool in Crypto (MPCS)',
    },
    short: {
      en: '51-trial audit across 785M ticks & -53% BTC holdout',
      id: 'Audit 51 hipotesis pada 785 jt tick & holdout BTC -53%',
    },
    metric: '785.6M ticks',
    image: '/img/mpcs.webp',
    imageAlt: {
      en: '7-year MPCS real-tick crypto equity and drawdown versus passive 50/50 BTC/ETH',
      id: 'Kurva ekuitas dan drawdown 7 tahun MPCS dibanding 50/50 pasif BTC/ETH',
    },
    imageFit: 'contain',
    imageBg: 'light',
    secondaryImage: '/img/mpcs-pbo.webp',
    secondaryCaption: {
      en: 'Five-Gate Overfitting Audit across N = 51 trials (DSR 0.9992, CSCV PBO 31.3%, Hansen SPA p=0.006, honest Gate 5 regime warning)',
      id: 'Audit Overfitting 5-Gate pada N = 51 hipotesis (DSR 0,9992, CSCV PBO 31,3%, Hansen SPA p=0,006, peringatan jujur Gate 5)',
    },
    togglePrimaryLabel: {
      en: 'View 7Y crypto equity',
      id: 'Lihat ekuitas kripto 7 thn',
    },
    toggleSecondaryLabel: {
      en: 'View 5-Gate PBO audit',
      id: 'Lihat audit PBO 5-Gate',
    },
    summary: {
      en: 'Series No. 2 monograph auditing 51 pre-registered crypto hypotheses across 785.64 million raw bid-ask ticks (2020-2026) and an untouched 17-month holdout with a -53.1% Bitcoin drawdown. Documents 25 eliminated hypotheses, mid-cap liquidity breakdown (48.3 bps median spreads), and a real-tick BTC/ETH hybrid posting Sharpe +1.45 (+16.42% CAGR, -15.1% MaxDD vs. -76.3% B&H, 2x spread +1.38).',
      id: 'Monograf Seri No. 2 yang mengaudit 51 hipotesis kripto pada 785,64 juta tick bid-ask riil (2020-2026) dan holdout 17 bulan tanpa sentuh dengan drawdown Bitcoin -53,1%. Mendokumentasikan 25 hipotesis gagal, rusaknya likuiditas altcoin mid-cap, serta hybrid BTC/ETH dengan Sharpe +1,45 (CAGR +16,42%, MaxDD -15,1% vs. -76,3% B&H, stres 2x spread +1,38).',
    },
    stack: ['Python', 'Numba', 'Microstructure', 'DSR / PBO / SPA', 'M1 Fill Audit', 'Monte Carlo'],
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mpcs-research' },
      { label: { en: 'Free 2-Page Sample', id: 'Sampel 2 Hal Gratis' }, url: 'https://github.com/stim-blip/mpcs-research/blob/main/MPCS_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph ($29)', id: 'Monograf Penuh ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-crypto' },
    ],
  },
  {
    id: 'mhgs',
    category: 'quant',
    title: {
      en: 'Hard to Fool in Gold (MHGS)',
      id: 'Hard to Fool in Gold (MHGS)',
    },
    short: {
      en: '52-trial audit across 17Y daily & tick data',
      id: 'Audit 52 hipotesis pada 17 thn data & tick',
    },
    metric: '394.4M ticks',
    image: '/img/mhgs.webp',
    imageAlt: {
      en: '17-year MHGS risk-adjusted equity curve versus passive gold',
      id: 'Kurva ekuitas 17 tahun MHGS dibanding emas pasif',
    },
    imageFit: 'contain',
    imageBg: 'light',
    secondaryImage: '/img/mhgs-pbo.webp',
    secondaryCaption: {
      en: 'CSCV PBO audit across 924 splits (17Y LFT 16.1% PASS | 7Y Hybrid 52.6% -> v1.1 11Y Hybrid 17.5% PASS across 394.4M ticks)',
      id: 'Audit CSCV PBO di 924 split (17Y LFT 16,1% LOLOS | 7Y Hybrid 52,6% -> v1.1 11Y Hybrid 17,5% LOLOS pada 394,4 jt tick)',
    },
    summary: {
      en: 'Empirical research monograph (v1.1) auditing 52 pre-registered spot gold hypotheses across 17Y daily data and 394.4M real bid-ask ticks (11Y, 2016-2026) using a custom Rust tick parser, Numba simulator, and 5-module Python engine (10/10 causality tests). Both 17Y LFT core (Sharpe +0.97, PBO 16.1%) and 11Y Hybrid (Sharpe +1.24, MaxDD 4.8%, PBO 17.5%, 11/11 positive years) clear 5/5 gates, while the frozen liquidity filter blocked 605/605 losing trades (-13.0%) in untouched 2016-2019 OOS.',
      id: 'Monograf riset empiris (v1.1) yang mengaudit 52 hipotesis emas spot pada 17 thn data harian dan 394,4 juta tick riil (11 thn, 2016-2026) lewat parser Rust, simulator Numba, dan engine Python 5 modul (10/10 tes kausalitas). Inti 17 thn (Sharpe +0,97, PBO 16,1%) dan Hybrid 11 thn (Sharpe +1,24, MaxDD 4,8%, PBO 17,5%, 11/11 thn positif) sama-sama lolos 5/5 Gate, sementara filter likuiditas memblokir 605/605 trade rugi (-13,0%) di OOS 2016-2019.',
    },
    stack: ['Python', 'Rust', 'Numba', 'Econometrics', 'DSR / PBO / SPA', 'Monte Carlo'],
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mhgs-research' },
      { label: { en: 'Free 2-Page Sample', id: 'Sampel 2 Hal Gratis' }, url: 'https://github.com/stim-blip/mhgs-research/blob/main/MHGS_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph ($29)', id: 'Monograf Penuh ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-gold' },
    ],
  },
  {
    id: 'civicmetric',
    category: 'quant',
    title: {
      en: 'CivicMetric v0.4.0',
      id: 'CivicMetric v0.4.0',
    },
    short: {
      en: 'Zero-dependency fiscal audit library & MCP server',
      id: 'Library audit fiskal Python & MCP server',
    },
    metric: '48/48 tests',
    image: '/img/civicweb.webp',
    imageAlt: {
      en: 'CivicMetric v0.4.0 btop++-style terminal audit dashboard over 38 Indonesian provinces',
      id: 'Dashboard audit terminal bergaya btop++ CivicMetric v0.4.0 untuk 38 provinsi Indonesia',
    },
    imageFit: 'cover',
    imageBg: 'dark',
    summary: {
      en: 'Published Python library, CLI, and stdio JSON-RPC 2.0 MCP server with zero external runtime dependencies. Covers Benford Law and HHI procurement checks, bid-rotation screening, Panel DiD with parallel-trends checks, and conflict-of-interest graph screening.',
      id: 'Library Python, CLI, dan server MCP stdio JSON-RPC 2.0 tanpa dependensi eksternal yang dirilis di PyPI. Mencakup cek Benford dan HHI pengadaan, deteksi rotasi tender, Panel DiD, serta skrining graf benturan kepentingan.',
    },
    stack: ['Python', 'CLI', 'MCP Server', 'Panel DiD', 'Econometrics', 'PyPI'],
    links: [
      { label: { en: 'PyPI Package', id: 'Paket PyPI' }, url: 'https://pypi.org/project/civicmetric/' },
      { label: { en: 'GitHub Repo', id: 'Repo GitHub' }, url: 'https://github.com/stim-blip/civicmetric' },
      { label: { en: 'Web Calculator', id: 'Kalkulator Web' }, url: 'https://xlixzolit.github.io/civicmetric-web/' },
    ],
  },
  {
    id: 'apbd-audit',
    category: 'quant',
    title: {
      en: 'Indonesia APBD Audit',
      id: 'Audit APBD 38 Provinsi',
    },
    short: {
      en: 'Reproducible public budget audit across 38 provinces',
      id: 'Audit anggaran publik 38 provinsi Indonesia',
    },
    metric: 'IDR 1,365T',
    image: '/img/apbd.webp',
    imageAlt: {
      en: 'Indonesia 38-Province APBD audit summary card',
      id: 'Kartu ringkasan audit APBD 38 provinsi Indonesia',
    },
    imageFit: 'cover',
    imageBg: 'light',
    summary: {
      en: 'Analyzed 76 official DJPK Kemenkeu budget and realization files covering all 38 Indonesian provinces (2023 vs. 2024) totaling IDR 1,365.10 trillion. Fully reproducible offline pipeline paired with a 100% client-side browser calculator.',
      id: 'Menganalisis 76 berkas resmi DJPK Kemenkeu yang mencakup seluruh 38 provinsi di Indonesia (2023 vs. 2024) senilai Rp1.365,10 triliun. Pipeline offline yang bisa direproduksi penuh plus kalkulator browser 100% client-side.',
    },
    stack: ['Python', 'Open Data', 'Data Pipelines', 'CivicMetric', 'Static Web'],
    links: [
      { label: { en: 'GitHub Audit', id: 'Repo Audit' }, url: 'https://github.com/stim-blip/indonesia-apbd-audit' },
      { label: { en: 'Client-Side App', id: 'Web Kalkulator' }, url: 'https://xlixzolit.github.io/civicmetric-web/' },
    ],
  },
  {
    id: 'ppi-ai',
    category: 'ai',
    title: {
      en: 'PPI Nowcasting & Local AI Suite',
      id: 'PPI Nowcasting & AI Lokal',
    },
    short: {
      en: 'BLS/FRED macro model, Whisper HUD & MediaPipe monitor',
      id: 'Model makro BLS/FRED, Whisper HUD & MediaPipe',
    },
    metric: 'R² 0.617',
    image: '/img/ai-macro.webp',
    imageAlt: {
      en: 'PPI Nowcasting and local AI tools summary card',
      id: 'Kartu ringkasan PPI Nowcasting dan tool AI lokal',
    },
    imageFit: 'cover',
    imageBg: 'dark',
    summary: {
      en: 'Walk-forward macroeconomic PPI nowcasting pipeline combining BLS release calendars, FRED series, and commodities (OOS Headline R² 0.617, 81.6% directional accuracy). Paired with lightweight local AI desktop tools built for 5.6 GB RAM hardware: SuaraChat (offline faster-whisper voice-to-chat HUD) and FokusLock (MediaPipe focus monitor).',
      id: 'Pipeline nowcasting PPI makroekonomi walk-forward yang menggabungkan jadwal rilis BLS, data FRED, dan komoditas (OOS Headline R² 0,617, akurasi arah 81,6%). Disertai tool AI lokal hemat RAM: SuaraChat (Whisper voice-to-chat offline) dan FokusLock (pemantau fokus MediaPipe).',
    },
    stack: ['Python', 'faster-whisper', 'MediaPipe', 'MCP', 'GTK3', 'FRED / BLS'],
    links: [
      { label: { en: 'GitHub Profile', id: 'Profil GitHub' }, url: 'https://github.com/stim-blip' },
      { label: { en: 'LinkedIn', id: 'LinkedIn' }, url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' },
    ],
  },
  {
    id: 'desktop-rust',
    category: 'ai',
    title: {
      en: 'Perenungan & IronRust',
      id: 'Perenungan & IronRust',
    },
    short: {
      en: 'Multi-threaded native Rust desktop utilities',
      id: 'Aplikasi desktop Rust native multi-thread',
    },
    metric: 'Rust + egui',
    image: '/img/perenungan.webp',
    imageAlt: {
      en: 'Perenungan classic leather-bound journaling app interface',
      id: 'Antarmuka klasik aplikasi jurnal Perenungan',
    },
    imageFit: 'cover',
    imageBg: 'dark',
    summary: {
      en: 'Low-overhead desktop software written in Rust for constrained Linux hardware: Perenungan (6.3 MB release journaling app with custom cursive font and personal Roman calendar system) and IronRust (12-thread rayon map engine reading 14,169 provinces and 950 units in ~520 ms).',
      id: 'Software desktop ringan berbasis Rust untuk laptop Linux RAM terbatas: Perenungan (aplikasi jurnal 6,3 MB dengan font tulis sambung kustom) dan IronRust (engine peta multi-thread rayon yang memuat 14.169 provinsi dalam ~520 ms).',
    },
    stack: ['Rust', 'eframe / egui', 'rayon', 'Linux', 'Low-RAM Systems'],
    links: [
      { label: { en: 'GitHub Profile', id: 'Profil GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
  {
    id: 'persist-suite',
    category: 'apps',
    title: {
      en: 'Persist, Hadir & Orbit',
      id: 'Persist, Hadir & Orbit',
    },
    short: {
      en: 'Offline-first Android suite with E2EE cloud sync',
      id: 'Suite Android offline-first dengan sinkronisasi E2EE',
    },
    metric: '80+ charts',
    image: '/img/persist.webp',
    imageAlt: {
      en: 'Persist Pribadi four-screen mobile UI showcase',
      id: 'Tampilan 4 layar antarmuka Persist Pribadi',
    },
    imageFit: 'contain',
    imageBg: 'light',
    summary: {
      en: 'Native Kotlin/Compose habit, focus, and statistical analytics suite featuring 80+ analytical cards (EWMA forecasts, change-point detection, Markov risk), client-side AES-256-GCM Supabase sync, Hadir minimalist launcher (7 Canvas 2D charts), and Orbit mutual family safety app (2.5 MB R8 release).',
      id: 'Aplikasi habit, fokus, dan analitik statistik native Kotlin/Compose dengan 80+ kartu statistik (EWMA, change-point, risiko Markov), sinkronisasi Supabase terenkripsi AES-256-GCM, launcher Hadir (7 grafik Canvas 2D), dan aplikasi keamanan keluarga Orbit (2,5 MB).',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'SQLite', 'Supabase', 'AES-256-GCM', 'Android'],
    links: [
      { label: { en: 'Persist Releases', id: 'Rilis Persist' }, url: 'https://github.com/stim-blip/persist-releases' },
      { label: { en: 'ForestWealth Releases', id: 'Rilis ForestWealth' }, url: 'https://github.com/stim-blip/forestwealth-releases' },
    ],
  },
  {
    id: 'web-suite',
    category: 'apps',
    title: {
      en: 'Mulai Belajar, siapUTBK & KasirGudang',
      id: 'Mulai Belajar, siapUTBK & KasirGudang',
    },
    short: {
      en: 'Offline-first web apps, encrypted exam portal & POS',
      id: 'Web app offline-first, portal ujian terenkripsi & POS',
    },
    metric: '1,877 Qs',
    image: '/img/mulai-belajar.webp',
    imageAlt: {
      en: 'Mulai Belajar offline-first study focus web interface',
      id: 'Antarmuka web fokus belajar offline-first Mulai Belajar',
    },
    imageFit: 'cover',
    imageBg: 'light',
    summary: {
      en: 'Shipped web products across the full stack: Mulai Belajar (Vite/TypeScript focus dial & Wilson 95% CI habit analytics), siapUTBK (client-side AES-256-GCM encrypted exam portal with 1,877 active questions), and KasirGudang (vanilla JS + Express + MariaDB atomic FIFO inventory and POS).',
      id: 'Produk web full-stack yang sudah dirilis: Mulai Belajar (Vite/TypeScript focus dial & analitik Wilson 95% CI), siapUTBK (portal tryout terenkripsi AES-256-GCM berisi 1.877 soal aktif), dan KasirGudang (JS + Express + MariaDB dengan transaksi FIFO atomik).',
    },
    stack: ['TypeScript', 'JavaScript', 'Vite', 'Express', 'MariaDB', 'MySQL', 'Web Crypto'],
    links: [
      { label: { en: 'Mulai Belajar Live', id: 'Buka Mulai Belajar' }, url: 'https://stim-blip.github.io/mulai-belajar/' },
      { label: { en: 'siapUTBK Live', id: 'Buka siapUTBK' }, url: 'https://stim-blip.github.io/siapUTBK/' },
    ],
  },
  {
    id: 'todep-games',
    category: 'craft',
    title: {
      en: 'TODEP, Godot 4 Games & Figma',
      id: 'TODEP, Game Godot 4 & Figma',
    },
    short: {
      en: 'C++20 audio synth, 2D/3D games & mobile UI systems',
      id: 'Synth audio C++20, game 2D/3D & sistem UI Figma',
    },
    metric: '1.7 MB APK',
    image: '/img/games-web.webp',
    imageAlt: {
      en: 'TODEP, Godot 4, and full-stack web summary card',
      id: 'Kartu ringkasan TODEP, Godot 4, dan web full-stack',
    },
    imageFit: 'cover',
    imageBg: 'light',
    summary: {
      en: 'TODEP is a zero-dependency C++20/AAudio hardware-style groovebox synthesizer APK (12 synth machines, 6x64 parameter-lock sequencer, 120 Hz Canvas UI). Alongside multiple exported 2D/3D Godot 4 (GDScript) and Scratch games (Linux/Windows), plus 4 editable mobile UI/UX prototypes in Figma (7 to 13 screens each).',
      id: 'TODEP adalah APK groovebox synthesizer C++20/AAudio tanpa dependensi luar (12 mesin synth, sequencer 6x64 P-lock, UI 120 Hz). Ditambah beberapa game 2D/3D Godot 4 (GDScript) dan Scratch (export Linux/Windows), serta 4 prototipe UI/UX Figma (7 sampai 13 layar per app).',
    },
    stack: ['C++20', 'AAudio', 'Godot 4', 'GDScript', 'React', 'Svelte', 'Vue', 'Figma'],
    links: [
      { label: { en: 'GitHub Portfolio', id: 'Portofolio GitHub' }, url: 'https://github.com/stim-blip' },
      { label: { en: 'LinkedIn', id: 'LinkedIn' }, url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' },
    ],
  },
];

export const EXPERIENCE: ExpItem[] = [
  {
    id: 'exp-ind',
    org: 'Independent',
    role: {
      en: 'Quant Systems, OSS Maintainer & AI',
      id: 'Quant Systems, OSS Maintainer & AI',
    },
    period: { en: '2024 - Now', id: '2024 - Kini' },
    detail: {
      en: 'Built and shipped the Hard to Fool Quantitative Research Trilogy (MHGS Gold, MPCS Crypto, MABC Multi-Asset: 112 pre-registered trials across 1.095B real ticks), CivicMetric v0.4.0 (PyPI + MCP server, IDR 1,365.10T APBD audit), PPI macro nowcasting (R² 0.617), local AI tools, and offline-first Android/desktop software.',
      id: 'Merancang dan merilis Trilogi Riset Kuantitatif Hard to Fool (MHGS Emas, MPCS Kripto, MABC Multi-Aset: 112 hipotesis pada 1,095 miliar tick riil), CivicMetric v0.4.0 (PyPI + MCP server, audit APBD Rp1.365,10T), model PPI (R² 0,617), tool AI lokal, serta aplikasi Android/desktop offline-first.',
    },
    image: '/img/banner.webp',
    imageFit: 'cover',
    imageBg: 'dark',
    stack: ['Python', 'Rust', 'C++', 'Kotlin', 'Econometrics', 'MCP'],
    links: [
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip' },
      { label: { en: 'Research Trilogy', id: 'Trilogi Riset' }, url: 'https://pribonezz.gumroad.com' },
    ],
  },
  {
    id: 'exp-free',
    org: 'Self-employed',
    role: {
      en: 'Software & Game Developer',
      id: 'Pengembang Perangkat Lunak & Game',
    },
    period: { en: '2025 - Now', id: '2025 - Kini' },
    detail: {
      en: 'Delivered custom full-stack web apps (React, Svelte, Vue, Express/MySQL2), 4 multi-screen Figma mobile UI systems, cross-platform 2D/3D Godot 4 (GDScript) games, and TODEP (C++20/AAudio APK).',
      id: 'Mengerjakan web app full-stack (React, Svelte, Vue, Express/MySQL2), 4 sistem UI Figma mobile, game 2D/3D Godot 4 (GDScript) lintas platform, dan TODEP (APK C++20/AAudio).',
    },
    image: '/img/games-web.webp',
    imageFit: 'cover',
    imageBg: 'light',
    stack: ['TypeScript', 'JavaScript', 'React', 'MySQL', 'GDScript', 'Figma'],
    links: [{ label: { en: 'LinkedIn', id: 'LinkedIn' }, url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' }],
  },
  {
    id: 'exp-mki',
    org: 'PT Master Kuliner Indonesia',
    role: {
      en: 'Promotions & Analytics Intern (PKL)',
      id: 'Magang (PKL) Promosi & Analitik',
    },
    period: { en: 'Jun - Sep 2026', id: 'Jun - Sep 2026' },
    detail: {
      en: 'Produced and edited short-form promotional videos for Instagram and TikTok, supported customer service inquiries, applied statistical analysis to content engagement, and delivered a formal defense report.',
      id: 'Memproduksi dan mengedit video promosi pendek untuk Instagram dan TikTok, membantu pelayanan pelanggan, menganalisis performa konten secara statistik, serta menyusun laporan dan presentasi sidang PKL.',
    },
    image: '/img/mki.webp',
    imageFit: 'cover',
    imageBg: 'light',
    stack: ['Video Editing', 'Customer Service', 'Data Analysis', 'Marketing Analytics'],
    links: [{ label: { en: 'LinkedIn', id: 'LinkedIn' }, url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' }],
  },
  {
    id: 'exp-org',
    org: 'SMK YAJ Depok & SMP Mawaddah',
    role: {
      en: 'Chairperson of SKS & PMR Wira',
      id: 'Ketua SKS & Ketua PMR Wira',
    },
    period: { en: '2022 - 2026', id: '2022 - 2026' },
    detail: {
      en: 'Led 36 members across 5 divisions as Chairperson of SKS (10/10 annual programs, AI-assisted reporting templates) and 67 members as Chairperson of PMR Wira (1st place West Java presentation, Wira Go Season 4). Earlier served as OSIS Secretary and PMR Madya Chairperson at SMP Mawaddah.',
      id: 'Memimpin 36 anggota lintas 5 divisi sebagai Ketua SKS (10/10 proker, templat pelaporan berbantuan AI) dan 67 anggota sebagai Ketua PMR Wira (Juara 1 presentasi Jawa Barat, Wira Go Season 4). Sebelumnya menjabat Sekretaris OSIS dan Ketua PMR Madya di SMP Mawaddah.',
    },
    image: '/img/org-sks.webp',
    imageFit: 'cover',
    imageBg: 'light',
    stack: ['Leadership', 'Public Speaking', 'Project Management', 'Documentation'],
    links: [{ label: { en: 'LinkedIn', id: 'LinkedIn' }, url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' }],
  },
];

export const STACK_GROUPS = [
  {
    label: { en: 'Languages', id: 'Bahasa' },
    items: 'Python, Rust, C++, C#, TypeScript, JavaScript, Kotlin, Go, PHP, GDScript, SQL',
  },
  {
    label: { en: 'Web & Data', id: 'Web & Data' },
    items: 'React, Laravel, Vite, Express, MariaDB, MySQL, MongoDB, Supabase, REST APIs, Data Pipelines',
  },
  {
    label: { en: 'Quant & AI', id: 'Quant & AI' },
    items: 'NumPy, Pandas, Numba, Econometrics, Time Series, MCP Servers, faster-whisper, MediaPipe, Figma',
  },
];

export const ELSEWHERE = [
  { label: 'GitHub', handle: 'stim-blip', url: 'https://github.com/stim-blip' },
  { label: 'LinkedIn', handle: 'muhammad-nizar-dev', url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' },
  { label: 'Gumroad', handle: 'pribonezz.gumroad.com', url: 'https://pribonezz.gumroad.com' },
  { label: 'PyPI', handle: 'civicmetric', url: 'https://pypi.org/project/civicmetric/' },
  { label: 'Email', handle: 'pribonezzprisai@gmail.com', url: 'mailto:pribonezzprisai@gmail.com' },
];
