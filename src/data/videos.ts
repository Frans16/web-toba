export interface VideoItem {
  title: string;
  meta: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  youtubeId?: string;
  sourceUrl: string;
}

export const featuredVideo: VideoItem = {
  title: 'Saksikan dan Sukseskanlah Pagelaran F1H2O 2024, Toba, Balige',
  meta: 'Sorotan Utama · 13 Feb 2024',
  duration: '04:18',
  thumbnail: '/images/hero-lake-toba.jpg',
  thumbnailAlt: 'Danau Toba dilihat dari tempat wisata Sippan',
  youtubeId: 'UhHgA7wgyE4',
  sourceUrl: 'https://www.youtube.com/watch?v=UhHgA7wgyE4',
};

export const videoQueue: VideoItem[] = [
  {
    title: 'Kampanye Pencegahan Korupsi',
    meta: '22 Apr 2024',
    duration: '03:12',
    thumbnail: '/images/ulos-ceremony.jpg',
    thumbnailAlt: 'Baju adat Batak dari kain ulos',
    sourceUrl: 'https://tobakab.go.id/video/kampanye-pencegahan-korupsi.html',
  },
  {
    title: 'Ayo Kita Dukung Keketuaan Indonesia di ASEAN 2023',
    meta: '25 Jan 2023',
    duration: '02:30',
    thumbnail: '/images/rumah-bolon.jpg',
    thumbnailAlt: 'Rumah Bolon, rumah tradisional Batak Toba',
    youtubeId: 'BZNJMG4a-xI',
    sourceUrl: 'https://tobakab.go.id/video/ayo-kita-dukung-keketuaan-indonesia-di-asean-2023.html',
  },
  {
    title: 'Promosi F1 Powerboat Championship F1H2O 2023 dalam Bahasa Batak',
    meta: '11 Jan 2023',
    duration: '02:05',
    thumbnail: '/images/hero-lake-toba.jpg',
    thumbnailAlt: 'Danau Toba dilihat dari tempat wisata Sippan',
    sourceUrl: 'https://tobakab.go.id/video/promosi-f1-powerboat-championship-f1h2o-2023-dalam-bahasa-batak.html',
    // no youtubeId — the only public YouTube upload of this video is private/unavailable
  },
];
