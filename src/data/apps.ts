export interface AppTile {
  href: string;
  icon: string;
  title: string;
  description: string;
}

export const appTiles: AppTile[] = [
  {
    href: 'https://pkk.tobakab.go.id',
    icon: 'diversity_3',
    title: 'Aplikasi PKK',
    description: 'Pemberdayaan Kesejahteraan Keluarga Kabupaten Toba',
  },
  {
    href: 'https://ekeuangan.tobakab.go.id',
    icon: 'account_balance_wallet',
    title: 'E-Keuangan',
    description: 'Aplikasi E-Budgeting Pemerintah Kabupaten Toba',
  },
  {
    href: 'https://lpse.tobakab.go.id',
    icon: 'gavel',
    title: 'LPSE',
    description: 'Sistem Pengadaan Secara Elektronik',
  },
  {
    href: 'https://jdih.tobakab.go.id',
    icon: 'menu_book',
    title: 'JDIH',
    description: 'Jaringan Dokumentasi dan Informasi Hukum',
  },
  {
    href: 'https://tobakab.go.id/pages/pd.html',
    icon: 'apartment',
    title: 'Organisasi Perangkat Daerah',
    description: 'Daftar lengkap OPD Kabupaten Toba',
  },
  {
    href: 'https://prp2.tobakab.go.id',
    icon: 'monitoring',
    title: 'PRP2',
    description: 'Progress Report Pengendalian Pembangunan',
  },
  {
    href: 'https://eperencanaan.tobakab.go.id',
    icon: 'event_note',
    title: 'E-Planning',
    description: 'Aplikasi perencanaan pembangunan daerah',
  },
  {
    href: 'https://dekranasda.tobakab.go.id',
    icon: 'storefront',
    title: 'DEKRANASDA',
    description: 'Dewan Kerajinan Nasional Kabupaten Toba',
  },
];
