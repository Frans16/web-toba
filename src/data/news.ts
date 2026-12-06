export interface NewsItem {
  href: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  source?: string;
}

export const featuredNews: NewsItem = {
  href: 'https://tobakab.go.id/daerah/ratusan-peserta-ramaikan-tour-de-toba.html',
  image: '/images/hero-lake-toba.jpg',
  imageAlt: 'Danau Toba dilihat dari tempat wisata Sippan',
  category: 'Daerah',
  date: '5 Des 2026',
  title: 'Ratusan Peserta Ramaikan Tour De Toba',
  excerpt:
    'Event sepeda tahunan kembali digelar, melintasi jalur ikonik di kawasan Danau Toba sekaligus mempromosikan wisata budaya Batak Toba.',
  source: 'Diskominfo Toba',
};

export const newsGrid: NewsItem[] = [
  {
    href: 'https://tobakab.go.id/daerah/bmkg-sampaikan-5-kesimpulan-terkait-getaran-di-bonatua-lunasi.html',
    image: '/images/rumah-bolon.jpg',
    imageAlt: 'Rumah Bolon, rumah tradisional Batak Toba',
    category: 'Daerah',
    date: '5 Des 2026',
    title: 'BMKG Sampaikan 5 Kesimpulan Terkait Getaran di Bonatua Lunasi',
    excerpt:
      'Hasil penelitian lanjutan BMKG dan BPBD terkait fenomena getaran yang sempat meresahkan warga.',
  },
  {
    href: 'https://tobakab.go.id/daerah/bupati-toba-hadiri-penyambutan-kapolres-toba-yang-baru-dengan-prosesi-adat-dan-pedang-pora.html',
    image: '/images/ulos-ceremony.jpg',
    imageAlt: 'Baju adat Batak dari kain ulos',
    category: 'Pemerintahan',
    date: '3 Des 2026',
    title: 'Bupati Toba Hadiri Penyambutan Kapolres Toba yang Baru dengan Prosesi Adat dan Pedang Pora',
    excerpt: 'Prosesi adat ulos dan pedang pora mewarnai acara serah terima jabatan Kapolres Toba.',
  },
  {
    href: 'https://tobakab.go.id/daerah/perkuat-tertib-administrasi-tp-pkk-toba-gelar-pelatihan-sim-pkk.html',
    image: '/images/hero-lake-toba.jpg',
    imageAlt: 'Danau Toba dilihat dari tempat wisata Sippan',
    category: 'Daerah',
    date: '5 Des 2026',
    title: 'Perkuat Tertib Administrasi, TP PKK Toba Gelar Pelatihan SIM PKK',
    excerpt:
      'TP PKK Kabupaten Toba menggelar pelatihan sistem informasi manajemen untuk memperkuat tertib administrasi organisasi.',
  },
];
