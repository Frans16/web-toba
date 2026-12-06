export interface StatFigure {
  label: string;
  value: string;
  unit?: string;
  icon: string;
  isIllustrative: boolean;
  source?: string;
}

export const stats: StatFigure[] = [
  {
    label: 'Luas Wilayah',
    value: '2.021',
    unit: 'km²',
    icon: 'map',
    isIllustrative: false,
    source: 'Pemkab Toba / BPS Kabupaten Toba, Toba Dalam Angka',
  },
  {
    label: 'Penduduk',
    value: '206.199',
    unit: 'jiwa',
    icon: 'groups',
    isIllustrative: false,
    source: 'BPS, Sensus Penduduk 2020',
  },
  {
    label: 'ASN / Pegawai',
    value: '4.883',
    icon: 'engineering',
    isIllustrative: false,
    source: 'BKPSDM Kabupaten Toba',
  },
  {
    label: '231 Desa & 13 Kel.',
    value: '16',
    unit: 'Kec.',
    icon: 'location_city',
    isIllustrative: false,
    source: 'Pemkab Toba, struktur administrasi resmi',
  },
];
