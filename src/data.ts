export type Lang = 'en' | 'id';
export type MobileTab = 'overview' | 'research' | 'systems' | 'info';

export interface BiText {
  en: string;
  id: string;
}

export interface LinkItem {
  label: BiText;
  url: string;
}

export interface MetricPair {
  label: BiText;
  value: string;
}

export type StatusTone = 'live' | 'pass' | 'caution';

export interface ResearchStudy {
  id: string;
  tab: BiText;
  shortMetric: string;
  title: BiText;
  period: string;
  status: BiText;
  statusTone: StatusTone;
  metrics: MetricPair[];
  image: string;
  imageAlt: BiText;
  imageCaption: BiText;
  secondaryImage?: string;
  secondaryCaption?: BiText;
  togglePrimaryLabel?: BiText;
  toggleSecondaryLabel?: BiText;
  summary: BiText;
  links: LinkItem[];
}

export interface SystemItem {
  id: string;
  name: string;
  domain: BiText;
  summary: BiText;
  detail: BiText;
  metric: string;
  stack: string;
  image: string;
  imageAlt: BiText;
  imageBg?: 'light' | 'dark';
  links: LinkItem[];
}

export interface ExpItem {
  id: string;
  period: string;
  org: string;
  role: BiText;
  detail: BiText;
}

export const UI = {
  brand: 'Muhammad Nizar',
  subtitle: {
    en: 'Quantitative Research & Systems',
    id: 'Riset Kuantitatif & Sistem',
  },
  tagline: {
    en: 'Empirical quantitative research, public-finance econometrics, and low-RAM systems.',
    id: 'Riset kuantitatif empiris, ekonometrika keuangan publik, dan sistem hemat RAM.',
  },
  bio: {
    en: 'I test systematic market strategies on raw bid-ask tick histories, audit public budgets and procurement records in Python, and build native Rust, Kotlin, and C++ tools tuned for 5.6 GB RAM hardware in Depok, Indonesia.',
    id: 'Saya menguji strategi pasar sistematis pada data tick bid-ask riil, mengaudit anggaran serta pengadaan publik di Python, dan membangun software native Rust, Kotlin, dan C++ yang ringan untuk laptop 5,6 GB RAM di Depok, Indonesia.',
  },
  nav: {
    overview: { en: 'Overview', id: 'Ringkasan' },
    research: { en: 'Research', id: 'Riset' },
    systems: { en: 'Systems', id: 'Sistem' },
    experience: { en: 'Background', id: 'Pengalaman' },
    contact: { en: 'Contact', id: 'Kontak' },
    info: { en: 'Info', id: 'Info' },
  },
  headings: {
    research: { en: 'Quantitative Research', id: 'Riset Kuantitatif' },
    researchNote: {
      en: '200+ pre-registered hypotheses audited across 1.38B real bid-ask ticks (2013–2026) and 21 years of emerging-market equities (2006–2026). Full rejection logs kept alongside surviving models.',
      id: '200+ hipotesis teraudit pada 1,38 miliar tick bid-ask riil (2013–2026) dan 21 tahun ekuitas pasar berkembang (2006–2026). Seluruh percobaan yang gagal dicatat bersama model yang lolos.',
    },
    systems: { en: 'Open Source & Systems', id: 'Open Source & Sistem' },
    experience: { en: 'Background', id: 'Pengalaman' },
    stack: { en: 'Tools', id: 'Perangkat' },
    contact: { en: 'Links', id: 'Tautan' },
    featured: { en: 'Flagship Study', id: 'Riset Utama' },
    openAllResearch: { en: 'Inspect all 6 studies', id: 'Buka semua 6 riset' },
    openAllSystems: { en: 'Browse all 7 systems', id: 'Lihat semua 7 sistem' },
  },
  zoomHint: { en: 'Open full-resolution figure', id: 'Buka grafik resolusi penuh' },
  tapZoomHint: { en: 'Tap figure for full-screen zoom', id: 'Ketuk grafik untuk zoom layar penuh' },
  close: { en: 'Close', id: 'Tutup' },
  themeDark: { en: 'Dark', id: 'Gelap' },
  themeLight: { en: 'Light', id: 'Terang' },
  footer: {
    en: 'Static TypeScript & Vite. Zero trackers.',
    id: 'TypeScript statis & Vite. Tanpa pelacak.',
  },
};

export const SCOPE_LEDGER: MetricPair[] = [
  { value: '1.38B', label: { en: 'Real bid-ask ticks audited', id: 'Tick bid-ask riil teraudit' } },
  { value: '21 Yrs', label: { en: 'EM equity & multi-asset panel', id: 'Panel ekuitas & multi-aset' } },
  { value: '7.64M', label: { en: 'SIRUP pkgs & 546-Pemda APBD', id: 'Paket SIRUP & APBD 546 Pemda' } },
  { value: '5.6 GB', label: { en: 'Target local RAM budget', id: 'Target RAM laptop lokal' } },
];

export const RESEARCH: ResearchStudy[] = [
  {
    id: 'm1-cap',
    tab: { en: 'Multi-Asset (M1-Cap)', id: 'Multi-Aset (M1-Cap)' },
    shortMetric: '+2.04 SR / -10% DD',
    title: {
      en: 'M1-Cap: Capped-Drawdown Multi-Asset Systematic Futures/CFD Program',
      id: 'M1-Cap: Program Multi-Aset Sistematis dengan Batas Drawdown -10%',
    },
    period: '2013–2026, OPSEC-Redacted Tearsheet',
    status: { en: 'Forward demo live (MT5)', id: 'Forward demo aktif (MT5)' },
    statusTone: 'live',
    metrics: [
      { label: { en: 'Sharpe (2x cost)', id: 'Sharpe (2x biaya)' }, value: '+2.04 (+1.99)' },
      { label: { en: 'CAGR / MaxDD', id: 'CAGR / MaxDD' }, value: '+25.9% / -10.0%' },
      { label: { en: 'CSCV PBO', id: 'CSCV PBO' }, value: '10.2% (0% loss)' },
      { label: { en: 'Block Perm p', id: 'Permutasi Blok' }, value: 'p = 0.0005' },
    ],
    image: '/img/m1-cap.webp',
    imageAlt: {
      en: 'M1-Cap 2013–2026 log-scale net equity curve and underwater drawdown versus S&P 500',
      id: 'Kurva ekuitas log-scale dan drawdown M1-Cap 2013–2026 dibanding S&P 500',
    },
    imageCaption: {
      en: 'Figure 1. 365-day net compounded wealth (Base=100) under 1x cost (+2.04 SR), 2x cost stress (+1.99), and full overnight carry stress (+1.60) vs. S&P 500 (+0.81, -24.3% DD). Selection locked <= 2023-12-31.',
      id: 'Gambar 1. Ekuitas bersih 365 hari pada biaya 1x (+2,04 SR), stres biaya 2x (+1,99), dan stres swap penuh (+1,60) vs. S&P 500 (+0,81, DD -24,3%). Seleksi dikunci <= 2023-12-31.',
    },
    secondaryImage: '/img/m1-cap-pbo.webp',
    secondaryCaption: {
      en: 'Figure 4. Bailey et al. (2017) CSCV PBO (10.2%, 0.0% OOS loss; full N=375 grid: 27.4% carry / 35.8% net) and 2,000x 5-day block sign-flip permutation null (Obs +2.04 vs. Null P99 +0.73).',
      id: 'Gambar 4. Audit CSCV PBO Bailey et al. (10,2%, 0,0% OOS rugi; grid penuh N=375: 27,4% carry / 35,8% net) serta uji permutasi blok 2.000x (Obs +2,04 vs. Null P99 +0,73).',
    },
    togglePrimaryLabel: { en: 'Equity & DD', id: 'Ekuitas & DD' },
    toggleSecondaryLabel: { en: 'CSCV & Permutation', id: 'CSCV & Permutasi' },
    summary: {
      en: 'Capped-risk multi-asset systematic sleeve combining cross-asset trend, defensive overlays, and nonlinear drawdown braking inside a -10.0% static ceiling (Calmar 2.60, 0.00e+00 causal truncation verified). Stress-tested under 2x execution friction, full overnight financing carry (+1.60 SR), discrete real-lot quantization, and anytime-valid Wang–Wang–Ziegel e-process live monitoring on MetaTrader 5.',
      id: 'Program sistematis multi-aset dengan batas drawdown statis -10,0% (Calmar 2,60, lolos uji kausalitas 0,00e+00). Diuji stres pada gesekan eksekusi 2x, beban swap penuh (+1,60 SR), kuantisasi lot riil diskret, serta pengawasan live anytime-valid e-backtesting di MetaTrader 5.',
    },
    links: [
      { label: { en: 'GitHub Profile', id: 'Profil GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
  {
    id: 'e1-def',
    tab: { en: 'EM Equities (E1-Def)', id: 'Ekuitas IDX (E1-Def)' },
    shortMetric: '+1.48 SR / 0% PBO',
    title: {
      en: 'E1-Def: 21-Year Defensive Emerging-Market Equity Allocation (IDX & 5 Asian Markets)',
      id: 'E1-Def: Alokasi Ekuitas Pasar Berkembang 21 Tahun (BEI & 5 Pasar Asia)',
    },
    period: '2006–2026, Monograph No. 4',
    status: { en: '5/5 gates cleared, 21/21 positive years', id: 'Lolos 5/5 Gate, 21/21 tahun positif' },
    statusTone: 'pass',
    metrics: [
      { label: { en: '21Y Sharpe (2x)', id: 'Sharpe 21T (2x)' }, value: '+1.48 (+1.39)' },
      { label: { en: 'CAGR (IDR / USD)', id: 'CAGR (IDR / USD)' }, value: '+12.9% / +9.4%' },
      { label: { en: 'MaxDD vs. IHSG', id: 'MaxDD vs. IHSG' }, value: '-11.5% vs -61%' },
      { label: { en: 'CSCV PBO', id: 'CSCV PBO' }, value: '0.0% PASS' },
    ],
    image: '/img/e1-def.webp',
    imageAlt: {
      en: 'E1-Def 21-year cumulative wealth in IDR and unhedged USD versus IHSG benchmark',
      id: 'Kurva ekuitas 21 tahun E1-Def dalam IDR dan USD dibanding IHSG',
    },
    imageCaption: {
      en: 'Figure 1. 21-year net wealth (60 bps round-trip + ARB limit-down lock) in local IDR (+12.9% CAGR) and unhedged USD (+9.4%) vs. IHSG (-61% MaxDD) across GFC 2008, COVID-19, and the 2024–2026 IDX bear market (+19.5% net).',
      id: 'Gambar 1. Ekuitas bersih 21 tahun (biaya 60 bps + kunci ARB) dalam IDR (+12,9% CAGR) dan USD (+9,4%) vs. IHSG (MaxDD -61%) melewati GFC 2008, COVID-19, dan bear market BEI 2024–2026 (+19,5%).',
    },
    secondaryImage: '/img/e1-def-asia.webp',
    secondaryCaption: {
      en: 'Figure 6. Zero-tuning transfer across 5 Asian equity markets (Indonesia, Malaysia, Thailand, Singapore, India, 2016–2026) and 3-year fat-tail Monte Carlo with 30% Sharpe haircut (98.2% P>0, median DD -10.4%).',
      id: 'Gambar 6. Transfer nol-tuning di 5 pasar saham Asia (Indonesia, Malaysia, Thailand, Singapura, India, 2016–2026) serta Monte Carlo 3 tahun dengan haircut Sharpe 30% (98,2% positif, median DD -10,4%).',
    },
    togglePrimaryLabel: { en: '21Y IDR/USD equity', id: 'Ekuitas 21T IDR/USD' },
    toggleSecondaryLabel: { en: '5 Asian markets & MC', id: '5 Pasar Asia & MC' },
    summary: {
      en: 'Models Indonesian equities across 21 years (2006–2026) with explicit 60 bps round-trip friction, auto-rejection limit-down (ARB) liquidity locks, synthetic 5%/yr delisting shocks (SR +1.33), and a global liquidity regime brake that cuts MaxDD across all 5 tested Asian markets without re-tuning. Clears all 5 overfitting gates at 0.0% CSCV PBO, +1.47 Sharpe at +1-day execution delay, and 21/21 positive calendar years.',
      id: 'Memodelkan ekuitas BEI selama 21 tahun (2006–2026) dengan biaya 60 bps pulang-pergi, simulasi kunci likuiditas ARB, uji stres delisting sintetis 5%/thn (SR +1,33), serta rem rezim likuiditas global yang memangkas MaxDD di 5/5 pasar Asia tanpa tuning ulang. Lolos 5/5 gate audit (CSCV PBO 0,0%, tunda +1 hari SR +1,47, 21/21 tahun positif).',
    },
    links: [
      { label: { en: 'Free 2-Page Excerpt (PDF)', id: 'Sampel 2 Hal (PDF)' }, url: '/docs/E1_Free_Sample_2Pages.pdf' },
      { label: { en: 'GitHub Profile', id: 'Profil GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
  {
    id: 'mabc',
    tab: { en: 'Multi-Asset (MABC)', id: 'Multi-Aset (MABC)' },
    shortMetric: '+1.72 SR / -7.2% DD',
    title: {
      en: 'Hard to Fool Across Asset Classes: Orthogonality, Dynamic Sizing & Real Lots',
      id: 'Hard to Fool Across Asset Classes: Ortogonalitas, Sizing Dinamis & Lot Riil',
    },
    period: '2020–2026, Monograph No. 3',
    status: { en: 'Forward demo running', id: 'Sedang uji forward demo' },
    statusTone: 'live',
    metrics: [
      { label: { en: 'Ticks', id: 'Tick Riil' }, value: '1.095B' },
      { label: { en: 'Sharpe (2x cost)', id: 'Sharpe (2x biaya)' }, value: '+1.72 (+1.62)' },
      { label: { en: 'Max Drawdown', id: 'Max Drawdown' }, value: '-7.2%' },
      { label: { en: 'Gold-Crypto Corr', id: 'Korelasi Harian' }, value: '+0.085' },
    ],
    image: '/img/mabc.webp',
    imageAlt: {
      en: '7-year MABC multi-asset equity and drawdown versus passive 50/50 Gold and Crypto',
      id: 'Kurva ekuitas dan drawdown 7 tahun MABC dibanding 50/50 pasif Emas dan Kripto',
    },
    imageCaption: {
      en: 'Figure 3. 7-year real-tick equity and drawdown (MM3 Conviction Sizing vs. static blend and passive 50/50 benchmark).',
      id: 'Gambar 3. Ekuitas dan drawdown 7 tahun tick riil (Conviction Sizing MM3 vs. blend statis dan 50/50 pasif).',
    },
    secondaryImage: '/img/mabc-trap.webp',
    secondaryCaption: {
      en: 'Figure 2. Double volatility-scaling trap: textbook vol/Kelly overlays size up on weaker days (+1.29 vs. +2.03 Sharpe), while MM3 separates confluence days (+2.33 vs. +0.94) across 9/9 neighbors.',
      id: 'Gambar 2. Jebakan double vol-scaling: overlay vol/Kelly menaikkan lot di hari lemah (+1,29 vs. +2,03), sedangkan MM3 memisahkan hari konfluensi (+2,33 vs. +0,94) di 9/9 tetangga parameter.',
    },
    togglePrimaryLabel: { en: 'Equity curve', id: 'Kurva ekuitas' },
    toggleSecondaryLabel: { en: 'Vol-scaling trap', id: 'Jebakan vol-scaling' },
    summary: {
      en: 'Combines systematic Gold and systematic Crypto across 1.095 billion bid-ask ticks. Adding textbook risk parity, downside semivariance, or risk-constrained Kelly on top of already vol-targeted sleeves lowered Sharpe because a second vol layer mistakes quiet cash periods for low-risk opportunity. Scaling by internal sleeve agreement (MM3) lifted Sharpe to +1.72 (Calmar 1.89, 99.8% 3-year bootstrap win rate) using 0.91x average leverage, with discrete real-lot quantization mapping the $25,000 threshold for full three-symbol retail execution.',
      id: 'Menggabungkan Emas dan Kripto sistematis pada 1,095 miliar tick bid-ask. Menumpuk risk parity atau Kelly di atas strategi yang sudah memakai volatility targeting justru menurunkan Sharpe karena lapisan kedua salah membaca periode sepi sebagai peluang aman. Pembobotan berbasis kesepakatan sleeve internal (MM3) menaikkan Sharpe ke +1,72 (Calmar 1,89, 99,8% menang 3 tahun) dengan leverage rata-rata 0,91x, dilengkapi audit lot riil dari $2,5k hingga $100k.',
    },
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mabc-research' },
      { label: { en: 'Free 2-Page Excerpt (PDF)', id: 'Sampel 2 Hal (PDF)' }, url: 'https://github.com/stim-blip/mabc-research/blob/main/MABC_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph + Audit Code ($29)', id: 'Monograf Penuh + Kode ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-multi-asset' },
    ],
  },
  {
    id: 'mhgs',
    tab: { en: 'Gold (MHGS v1.1)', id: 'Emas (MHGS v1.1)' },
    shortMetric: '+1.24 SR / 17.5% PBO',
    title: {
      en: 'Hard to Fool in Gold: 52 Hypotheses Across 17 Years and 394 Million Ticks',
      id: 'Hard to Fool in Gold: Audit 52 Hipotesis pada 17 Tahun dan 394 Juta Tick',
    },
    period: '2010–2026, Monograph No. 1 (v1.1)',
    status: { en: '5/5 gates cleared (LFT 17Y & Hybrid 11Y)', id: 'Lolos 5/5 Gate (LFT 17T & Hybrid 11T)' },
    statusTone: 'pass',
    metrics: [
      { label: { en: 'Ticks (11Y)', id: 'Tick (11 Thn)' }, value: '394.4M' },
      { label: { en: '11Y Hybrid SR', id: 'Sharpe 11 Thn' }, value: '+1.24 (t +4.12)' },
      { label: { en: 'CSCV PBO', id: 'CSCV PBO' }, value: '17.5% PASS' },
      { label: { en: '16–19 OOS Saved', id: 'OOS 16–19' }, value: '605/605 blocked' },
    ],
    image: '/img/mhgs.webp',
    imageAlt: {
      en: '17-year MHGS risk-adjusted equity curve versus passive gold',
      id: 'Kurva ekuitas 17 tahun MHGS dibanding emas pasif',
    },
    imageCaption: {
      en: 'Figure 2. 17-year Point-in-Time MHGS low-frequency core vs. passive gold (Sharpe +0.97, MaxDD 13.2% vs. 44.4% passive).',
      id: 'Gambar 2. Inti low-frequency MHGS 17 tahun vs. emas pasif (Sharpe +0,97, MaxDD 13,2% vs. 44,4% pasif).',
    },
    secondaryImage: '/img/mhgs-pbo.webp',
    secondaryCaption: {
      en: 'Figure 4. CSCV PBO logit distributions across 924 splits: 17-year MHGS LFT core (16.1% PASS) and 11-year MHGS Hybrid across 394.4M ticks (17.5% PASS).',
      id: 'Gambar 4. Distribusi logit CSCV PBO di 924 split: inti MHGS LFT 17 tahun (16,1% LOLOS) dan MHGS Hybrid 11 tahun pada 394,4 jt tick (17,5% LOLOS).',
    },
    togglePrimaryLabel: { en: '17Y equity curve', id: 'Ekuitas 17 thn' },
    toggleSecondaryLabel: { en: 'CSCV PBO audit', id: 'Audit CSCV PBO' },
    summary: {
      en: 'Audits 52 pre-registered gold hypotheses using a Rust binary tick parser, a Numba tick broker simulator, and a causal five-module Python core (10/10 causality tests). All 5 intraday breakouts failed under real spreads and gap slippage. Across 20 purged OOS quarters, L2 logistic regression (+0.76) and random forests (+0.60) lost to a single dimensionless spread-to-ATR filter (+0.99). In v1.1, adding 4 untouched years (2016–2019, 85.0M ticks) confirmed that unfiltered intraday trades lost -13.0% across 605 fills while the frozen filter blocked all 605 automatically, clearing all 5 overfitting gates at 17.5% CSCV PBO (11/11 positive years).',
      id: 'Mengaudit 52 hipotesis emas memakai parser tick Rust, simulator Numba, dan engine Python lima modul (10/10 tes kausalitas). Seluruh 5 aturan intraday breakout gagal kena spread dan gap slippage. Di 20 kuartal walk-forward, regresi L2 (+0,76) dan random forest (+0,60) kalah dari satu baris filter spread/ATR (+0,99). Di v1.1, tambahan 4 tahun perawan (2016–2019, 85 jt tick) membuktikan filter itu otomatis memblokir 605/605 trade rugi (-13,0%) dan meloloskan seluruh 5 gate audit dengan CSCV PBO 17,5% (11/11 tahun positif).',
    },
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mhgs-research' },
      { label: { en: 'Free 2-Page Excerpt (PDF)', id: 'Sampel 2 Hal (PDF)' }, url: 'https://github.com/stim-blip/mhgs-research/blob/main/MHGS_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph v1.1 ($29)', id: 'Monograf v1.1 ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-gold' },
    ],
  },
  {
    id: 'mpcs',
    tab: { en: 'Crypto (MPCS)', id: 'Kripto (MPCS)' },
    shortMetric: '+1.45 SR / 31.3% PBO',
    title: {
      en: 'Hard to Fool in Crypto: 51 Hypotheses Across 785M Real Ticks & a -53% Holdout',
      id: 'Hard to Fool in Crypto: Audit 51 Hipotesis pada 785 Juta Tick & Holdout -53%',
    },
    period: '2020–2026, Monograph No. 2',
    status: { en: '4/5 gates (honest Gate 5 warning)', id: '4/5 Gate (peringatan jujur Gate 5)' },
    statusTone: 'caution',
    metrics: [
      { label: { en: 'Ticks', id: 'Tick Riil' }, value: '785.6M' },
      { label: { en: 'Sharpe (2x spread)', id: 'Sharpe (2x spread)' }, value: '+1.45 (+1.38)' },
      { label: { en: 'MaxDD vs. B&H', id: 'MaxDD vs. B&H' }, value: '-15.1% vs -76.3%' },
      { label: { en: 'CSCV PBO', id: 'CSCV PBO' }, value: '31.3% PASS' },
    ],
    image: '/img/mpcs.webp',
    imageAlt: {
      en: '7-year MPCS real-tick crypto equity and drawdown versus passive 50/50 BTC/ETH',
      id: 'Kurva ekuitas dan drawdown 7 tahun MPCS dibanding 50/50 pasif BTC/ETH',
    },
    imageCaption: {
      en: 'Figure 2. 7-year real-tick BTC/ETH hybrid under 1x spread, 2x spread, and worst-case financing vs. passive 50/50 buy-and-hold.',
      id: 'Gambar 2. Hybrid BTC/ETH 7 tahun tick riil pada spread 1x, 2x, dan financing terburuk dibanding beli-tahan 50/50.',
    },
    secondaryImage: '/img/mpcs-pbo.webp',
    secondaryCaption: {
      en: 'Figure 4. Five-Gate audit across N = 51 trials (DSR 0.9992, CSCV PBO 31.3%, Hansen SPA p = 0.006, MinTRL 1.18y, with honest Gate 5 regime warning).',
      id: 'Gambar 4. Audit 5-Gate pada N = 51 hipotesis (DSR 0,9992, CSCV PBO 31,3%, Hansen SPA p = 0,006, MinTRL 1,18 thn, dengan peringatan jujur Gate 5).',
    },
    togglePrimaryLabel: { en: '7Y equity curve', id: 'Ekuitas 7 thn' },
    toggleSecondaryLabel: { en: 'CSCV PBO audit', id: 'Audit PBO' },
    summary: {
      en: 'Audits 51 pre-registered cryptocurrency hypotheses across 785.64 million bid-ask ticks and an untouched 17-month holdout containing a -53.1% Bitcoin crash. 25 of 51 ideas were killed before freezing (0/3 intraday pairs, altcoin carry at -5.64 Sharpe, mid-cap altcoins breaking at 48.3 bps median spreads). The surviving BTC/ETH composite posts +1.45 Sharpe (+16.4% CAGR, -15.1% MaxDD) while reporting both its winning intraday holdout sleeve (+5.5%/yr) and two losing holdout sleeves (-1.15 and -0.99 Sharpe) without post-hoc pruning.',
      id: 'Mengaudit 51 hipotesis kripto pada 785,64 juta tick bid-ask dan holdout 17 bulan tanpa sentuh saat Bitcoin anjlok -53,1%. 25 dari 51 ide dikubur sebelum freeze (0/3 intraday pairs, carry altcoin -5,64 Sharpe, altcoin mid-cap rusak di spread median 48,3 bps). Hybrid BTC/ETH mencatat Sharpe +1,45 (CAGR +16,4%, MaxDD -15,1%) sambil melaporkan jujur sleeve holdout yang menang maupun yang kalah tanpa dipangkas belakangan.',
    },
    links: [
      { label: { en: 'GitHub Dossier', id: 'Dossier GitHub' }, url: 'https://github.com/stim-blip/mpcs-research' },
      { label: { en: 'Free 2-Page Excerpt (PDF)', id: 'Sampel 2 Hal (PDF)' }, url: 'https://github.com/stim-blip/mpcs-research/blob/main/MPCS_Free_Sample_2Pages.pdf' },
      { label: { en: 'Full Monograph ($29)', id: 'Monograf Penuh ($29)' }, url: 'https://pribonezz.gumroad.com/l/hard-to-fool-crypto' },
    ],
  },
  {
    id: 'fx-audit',
    tab: { en: 'G10 FX Audit', id: 'Audit G10 FX' },
    shortMetric: '0/54, 207.4M ticks',
    title: {
      en: 'Why 54 G10 FX Strategies Failed Retail Execution (207M Ticks & Close-Time Mirages)',
      id: 'Kenapa 54 Strategi G10 FX Gagal di Eksekusi Retail (207 Juta Tick & Jebakan Jam Tutup)',
    },
    period: '2010–2026, Negative-Result Audit',
    status: { en: 'Rejected for live deployment (0/54 survivors)', id: 'Ditolak untuk live (0/54 lolos)' },
    statusTone: 'caution',
    metrics: [
      { label: { en: 'Hypotheses', id: 'Hipotesis' }, value: '54 tested' },
      { label: { en: 'FX Ticks', id: 'Tick FX Riil' }, value: '207.4M' },
      { label: { en: 'Close-Time Bug', id: 'Bug 00:00 UTC' }, value: '+2.01 -> -0.56' },
      { label: { en: 'Retail Swap Drag', id: 'Pajak Swap CFD' }, value: '-1.0 to -3.8%/yr' },
    ],
    image: '/img/fx-audit.webp',
    imageAlt: {
      en: 'Yahoo FX 00:00 UTC close-time look-ahead collapse and 207.4M-tick intraday fixing spread audit',
      id: 'Runtuhnya Sharpe palsu bug jam tutup 00:00 UTC Yahoo FX dan audit 207,4 juta tick intraday fixing',
    },
    imageCaption: {
      en: 'Left: Aligning Yahoo daily FX (00:00 UTC) with US/EU bond yields (21:00 UTC) created fake +1.70 to +2.01 Sharpe that collapsed to -0.62 / -0.56 under D+1 alignment. Right: Across 207.4M real EURUSD/USDJPY ticks, Tokyo Gotobi (+1.61 bps gross) is completely absorbed by retail spreads (+0.04 bps net).',
      id: 'Kiri: Menyelaraskan candle harian FX Yahoo (00:00 UTC) dengan yield obligasi AS/Eropa (21:00 UTC) menghasilkan Sharpe palsu +1,70 s/d +2,01 yang jatuh ke -0,62 / -0,56 saat diberi jeda D+1. Kanan: Pada 207,4 jt tick riil, Tokyo Gotobi (+1,61 bps kotor) habis tepat di batas spread retail (+0,04 bps bersih).',
    },
    summary: {
      en: 'Built a primary-source G10 macro warehouse directly from six central banks (US Treasury, ECB, BoE, MoF Japan, BoC, SNB), OECD SDMX (3M/10Y/CPI/CLI), and CFTC TFF futures positioning, then tested 42 daily macro and 12 zero-swap intraday fixing strategies across 207.4 million real EURUSD and USDJPY ticks. None cleared the incremental bar over Gold + Crypto. Keeping and publishing clean negative results prevented deploying a structurally swap-negative asset class.',
      id: 'Membangun warehouse makro G10 langsung dari enam bank sentral (US Treasury, ECB, BoE, MoF Jepang, BoC, SNB), OECD SDMX, dan CFTC TFF futures, lalu menguji 42 strategi makro harian dan 12 strategi intraday zero-swap pada 207,4 juta tick riil EURUSD/USDJPY. Tidak satu pun menembus standar MABC. Hasil negatif ini mencegah pengerahan modal ke kelas aset yang secara struktural tergerus swap asimetris.',
    },
    links: [
      { label: { en: 'GitHub Profile', id: 'Profil GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
];

export const SYSTEMS: SystemItem[] = [
  {
    id: 'civicmetric',
    name: 'CivicMetric v0.5.0',
    domain: { en: 'Python library & data-backed MCP', id: 'Library Python & MCP berbasis data' },
    summary: {
      en: 'Zero-dependency public fiscal & procurement statistical toolkit (10 MCP tools).',
      id: 'Toolkit statistik audit fiskal & pengadaan zero-dependency (10 tool MCP).',
    },
    detail: {
      en: 'Zero-dependency Python library, CLI, and 10-tool stdio JSON-RPC 2.0 MCP server. v0.5.0 replaces heuristic thresholds with Benjamini–Hochberg FDR, exact power-law & non-round binomial bunching tests, log-scale outliers, method-split Benford checks, Placebo-in-Time Panel DiD, SIRUP/BPK adapters, and a compact SQLite hub query layer.',
      id: 'Library Python zero-dependency, CLI, dan server MCP JSON-RPC 2.0 (10 tool). v0.5.0 mengganti aturan heuristik dengan BH-FDR, uji binomial bunching ber-kontrol power-law & angka bulat, outlier log-scale, Benford per metode, Placebo-in-Time DiD, adapter SIRUP/BPK, serta indeks query SQLite.',
    },
    metric: '56/56 tests, 10 MCP',
    stack: 'Python, SQLite, MCP, BH-FDR, PyPI',
    image: '/img/civicweb.webp',
    imageAlt: { en: 'CivicMetric terminal audit interface', id: 'Tampilan audit terminal CivicMetric' },
    imageBg: 'dark',
    links: [
      { label: { en: 'PyPI', id: 'PyPI' }, url: 'https://pypi.org/project/civicmetric/' },
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip/civicmetric' },
      { label: { en: 'Web Calculator', id: 'Kalkulator Web' }, url: 'https://xlixzolit.github.io/civicmetric-web/' },
    ],
  },
  {
    id: 'apbd-audit',
    name: 'Indonesia APBD & SIRUP Audit v2',
    domain: { en: 'Empirical public-finance audit', id: 'Audit empiris keuangan publik' },
    summary: {
      en: '7.64M procurement packages (Rp1,998T), 546 Pemda (2019–2025), and 3,022 BPK opinions.',
      id: '7,64 juta paket SIRUP (Rp1.998T), 546 Pemda (2019–2025), dan 3.022 opini BPK.',
    },
    detail: {
      en: 'Nationwide empirical audit documenting a -98.1% (53.8x) procurement cliff past Indonesia’s Rp200M direct-contracting limit (14.68x bunching in Pengadaan Langsung vs. 1.45–1.54x placebo cutoffs), a 7-year structural drop in capital spend (19.7% to 11.1%) with 38.7–42.2% Q4 cash surges, and BH-FDR validation against BPK RI opinions confirming Goodhart’s Law (absorption p = 0.342).',
      id: 'Audit nasional yang menemukan tebing pengadaan -98,1% (53,8x) tepat melewati batas Rp200 jt Perpres (bunching 14,68x di Pengadaan Langsung vs. 1,45–1,54x ambang placebo), penurunan struktural Belanja Modal 7 tahun (19,7% ke 11,1%) dengan lonjakan Q4 38,7–42,2%, serta validasi BH-FDR terhadap opini BPK yang membuktikan Goodhart’s Law (serapan p = 0,342).',
    },
    metric: '7.64M pkgs, 546 Pemda',
    stack: 'Python, DJPK, SIRUP, BPK IHPS, SQLite',
    image: '/img/apbd-v2-sirup.webp',
    imageAlt: {
      en: 'Rp200M direct-contracting procurement cliff across 7.64 million SIRUP packages',
      id: 'Tebing pagu Rp200 juta pada 7,64 juta paket pengadaan SIRUP Indonesia',
    },
    imageBg: 'light',
    links: [
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip/indonesia-apbd-audit' },
      { label: { en: 'Calculator', id: 'Kalkulator' }, url: 'https://xlixzolit.github.io/civicmetric-web/' },
    ],
  },
  {
    id: 'ppi-ai',
    name: 'PPI Nowcasting & Local AI',
    domain: { en: 'Macro modeling & Linux tools', id: 'Model makro & tool Linux' },
    summary: {
      en: 'Walk-forward BLS/FRED inflation model plus low-RAM local Whisper and MediaPipe tools.',
      id: 'Model nowcasting inflasi BLS/FRED serta tool Whisper & MediaPipe hemat RAM.',
    },
    detail: {
      en: 'Walk-forward macroeconomic PPI nowcasting combining BLS release calendars, FRED series, and commodities (OOS Headline R² 0.617, 81.6% directional accuracy). Alongside local desktop tools written for 5.6 GB RAM hardware: SuaraChat (offline faster-whisper HUD) and FokusLock (MediaPipe focus monitor).',
      id: 'Pipeline nowcasting PPI makroekonomi walk-forward yang menggabungkan jadwal rilis BLS, data FRED, dan komoditas (OOS Headline R² 0,617, akurasi arah 81,6%), ditambah tool lokal hemat RAM: SuaraChat (Whisper offline) dan FokusLock (pemantau fokus MediaPipe).',
    },
    metric: 'R² 0.617',
    stack: 'Python, faster-whisper, MediaPipe, GTK3',
    image: '/img/ai-macro.webp',
    imageAlt: { en: 'PPI nowcasting and local AI summary', id: 'Ringkasan PPI nowcasting dan AI lokal' },
    imageBg: 'dark',
    links: [
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
  {
    id: 'desktop-rust',
    name: 'Perenungan & IronRust',
    domain: { en: 'Native Rust desktop apps', id: 'Aplikasi desktop Rust native' },
    summary: {
      en: 'Multi-threaded native tools built for constrained Linux laptops.',
      id: 'Aplikasi desktop multi-thread untuk laptop Linux RAM terbatas.',
    },
    detail: {
      en: 'Perenungan is a 6.3 MB release journaling app with a custom cursive font and calendar system. IronRust is a 12-thread rayon map engine loading 14,169 provinces and 950 units in ~520 ms.',
      id: 'Perenungan adalah aplikasi jurnal 6,3 MB dengan font tulis sambung kustom. IronRust adalah engine peta 12-thread rayon yang memuat 14.169 provinsi dan 950 unit dalam ~520 ms.',
    },
    metric: '520 ms load',
    stack: 'Rust, eframe/egui, rayon, Linux',
    image: '/img/perenungan.webp',
    imageAlt: { en: 'Perenungan journaling application', id: 'Aplikasi jurnal Perenungan' },
    imageBg: 'dark',
    links: [
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
  {
    id: 'persist-suite',
    name: 'Persist, Hadir & Orbit',
    domain: { en: 'Android & E2EE cloud sync', id: 'Android & sinkronisasi E2EE' },
    summary: {
      en: 'Offline-first Android habit analytics suite with client-side AES-256-GCM sync.',
      id: 'Suite Android offline-first dengan analitik statistik & sinkronisasi AES-256-GCM.',
    },
    detail: {
      en: 'Persist ships 80+ statistical cards (EWMA forecasts, change-point detection, Markov failure risk) with client-side AES-256-GCM Supabase sync and OTA updates. Paired with Hadir (minimalist launcher with 7 Canvas 2D charts) and Orbit (2.5 MB mutual family safety APK).',
      id: 'Persist memuat 80+ kartu statistik (EWMA, change-point, risiko Markov) dengan sinkronisasi Supabase terenkripsi AES-256-GCM dan OTA update, ditambah launcher Hadir dan aplikasi keamanan keluarga Orbit (2,5 MB).',
    },
    metric: '80+ charts',
    stack: 'Kotlin, Jetpack Compose, SQLite, AES-256-GCM',
    image: '/img/persist.webp',
    imageAlt: { en: 'Persist mobile UI', id: 'Antarmuka mobile Persist' },
    imageBg: 'light',
    links: [
      { label: { en: 'Persist Releases', id: 'Rilis Persist' }, url: 'https://github.com/stim-blip/persist-releases' },
      { label: { en: 'ForestWealth Releases', id: 'Rilis ForestWealth' }, url: 'https://github.com/stim-blip/forestwealth-releases' },
    ],
  },
  {
    id: 'web-suite',
    name: 'Mulai Belajar, siapUTBK & KasirGudang',
    domain: { en: 'Web apps & encrypted exam portal', id: 'Aplikasi web & portal ujian terenkripsi' },
    summary: {
      en: 'Offline-first study tracker, AES-256-GCM tryout portal (1,877 Qs), and FIFO POS.',
      id: 'Pelacak fokus offline-first, portal tryout AES-256-GCM (1.877 soal), dan POS FIFO.',
    },
    detail: {
      en: 'Mulai Belajar (Vite/TypeScript focus dial and Wilson 95% CI habit tracking), siapUTBK (client-side encrypted UTBK SNBT 2027 drill portal with 1,877 active questions), and KasirGudang (Express + MariaDB atomic FIFO inventory system).',
      id: 'Mulai Belajar (Vite/TypeScript focus dial & Wilson 95% CI), siapUTBK (portal latihan UTBK terenkripsi client-side berisi 1.877 soal), serta KasirGudang (Express + MariaDB transaksi FIFO atomik).',
    },
    metric: '1,877 Qs',
    stack: 'TypeScript, Vite, Express, MariaDB, Web Crypto',
    image: '/img/mulai-belajar.webp',
    imageAlt: { en: 'Mulai Belajar study web app', id: 'Aplikasi web Mulai Belajar' },
    imageBg: 'light',
    links: [
      { label: { en: 'Mulai Belajar', id: 'Mulai Belajar' }, url: 'https://stim-blip.github.io/mulai-belajar/' },
      { label: { en: 'siapUTBK', id: 'siapUTBK' }, url: 'https://stim-blip.github.io/siapUTBK/' },
    ],
  },
  {
    id: 'todep-games',
    name: 'TODEP & Godot 4 Games',
    domain: { en: 'C++20 audio DSP & game dev', id: 'Audio DSP C++20 & game dev' },
    summary: {
      en: '1.7 MB zero-dependency C++20/AAudio groovebox synth APK and cross-platform Godot games.',
      id: 'APK groovebox synthesizer C++20/AAudio 1,7 MB tanpa dependensi dan game Godot 4.',
    },
    detail: {
      en: 'TODEP runs 12 synth machines and a 6x64 parameter-lock sequencer on native C++20/AAudio with a 120 Hz Canvas UI. Alongside exported 2D/3D Godot 4 (GDScript) games for Linux and Windows.',
      id: 'TODEP menjalankan 12 mesin synth dan sequencer 6x64 parameter-lock di C++20/AAudio native dengan UI 120 Hz, ditambah beberapa game 2D/3D Godot 4 untuk Linux dan Windows.',
    },
    metric: '1.7 MB APK',
    stack: 'C++20, AAudio, Godot 4, GDScript',
    image: '/img/games-web.webp',
    imageAlt: { en: 'TODEP and Godot 4 summary', id: 'Ringkasan TODEP dan Godot 4' },
    imageBg: 'light',
    links: [
      { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/stim-blip' },
    ],
  },
];

export const EXPERIENCE: ExpItem[] = [
  {
    id: 'exp-ind',
    period: '2024–Present',
    org: 'Independent Research & Engineering',
    role: { en: 'Quantitative Researcher & Software Developer', id: 'Peneliti Kuantitatif & Pengembang Software' },
    detail: {
      en: 'Built a Rust/Numba tick simulation stack (1.38B real bid-ask ticks across Gold, Crypto, and G10 FX plus 21-year emerging-market equities), authored four Hard to Fool research monographs, shipped CivicMetric v0.5.0 with a 7.64M-package procurement & 546-Pemda fiscal hub, and built offline-first Android/Linux tools.',
      id: 'Membangun engine simulasi tick Rust/Numba (1,38 miliar tick riil di Emas, Kripto, dan G10 FX plus 21 tahun ekuitas pasar berkembang), menulis empat monograf riset Hard to Fool, mengembangkan CivicMetric v0.5.0 dengan hub audit 7,64 juta paket SIRUP & 546 Pemda, serta membangun aplikasi Android/Linux offline-first.',
    },
  },
  {
    id: 'exp-mki',
    period: 'Jun–Sep 2026',
    org: 'PT Master Kuliner Indonesia',
    role: { en: 'Promotions & Analytics Intern (PKL)', id: 'Magang (PKL) Promosi & Analitik' },
    detail: {
      en: 'Edited short-form promotional video for Instagram and TikTok, handled customer inquiries, ran statistical engagement analysis, and delivered a formal defense report.',
      id: 'Memproduksi video promosi pendek untuk Instagram dan TikTok, menangani pertanyaan pelanggan, melakukan analisis statistik engagement, serta menyusun laporan sidang PKL.',
    },
  },
  {
    id: 'exp-org',
    period: '2022–2026',
    org: 'SMK YAJ Depok & SMP Mawaddah',
    role: { en: 'Chairperson of SKS & PMR Wira', id: 'Ketua SKS & Ketua PMR Wira' },
    detail: {
      en: 'Led 36 members across 5 divisions in SKS (10/10 annual programs) and 67 members in PMR Wira (1st place West Java presentation, Wira Go Season 4). Earlier served as OSIS Secretary and PMR Madya Chairperson.',
      id: 'Memimpin 36 anggota di 5 divisi SKS (10/10 proker) dan 67 anggota PMR Wira (Juara 1 presentasi Jawa Barat, Wira Go Season 4). Sebelumnya Sekretaris OSIS dan Ketua PMR Madya.',
    },
  },
];

export const STACK_GROUPS = [
  {
    label: { en: 'Languages', id: 'Bahasa' },
    items: 'Python, Rust, C++, TypeScript, JavaScript, Kotlin, Go, SQL, GDScript',
  },
  {
    label: { en: 'Quantitative', id: 'Kuantitatif' },
    items: 'NumPy, Pandas, Numba, SciPy, Time-Series Validation, DSR / CSCV PBO / Hansen SPA, Monte Carlo',
  },
  {
    label: { en: 'Systems & Web', id: 'Sistem & Web' },
    items: 'Linux, eframe/egui, Jetpack Compose, Vite, Express, MariaDB, SQLite, Supabase, MCP Servers',
  },
];

export const ELSEWHERE = [
  { label: 'GitHub', handle: 'github.com/stim-blip', url: 'https://github.com/stim-blip' },
  { label: 'LinkedIn', handle: 'linkedin.com/in/muhammad-nizar-dev', url: 'https://www.linkedin.com/in/muhammad-nizar-dev/' },
  { label: 'X', handle: '@MuhammadNlzar', url: 'https://x.com/MuhammadNlzar' },
  { label: 'Gumroad', handle: 'pribonezz.gumroad.com', url: 'https://pribonezz.gumroad.com' },
  { label: 'PyPI', handle: 'pypi.org/project/civicmetric', url: 'https://pypi.org/project/civicmetric/' },
  { label: 'Email', handle: 'pribonezzprisai@gmail.com', url: 'mailto:pribonezzprisai@gmail.com' },
];
