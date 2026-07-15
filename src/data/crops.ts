// Master crop reference data (niche -> main category -> varieties).
// This mirrors how reference/master data is handled in real apps: a single
// typed data source that the UI queries and searches, instead of values
// hand-picked and hardcoded inside a screen component.

export interface CropVariety {
  variety: string;
  scientificName: string;
}

export interface CropCategory {
  category: string;
  varieties: CropVariety[];
}

export interface CropNiche {
  niche: string;
  categories: CropCategory[];
}

export const CROP_DATA: CropNiche[] = [
  {
    niche: 'Cereals',
    categories: [
      {
        category: 'Rice',
        varieties: [
          { variety: 'Swarna', scientificName: 'Oryza sativa' },
          { variety: 'IR64', scientificName: 'Oryza sativa' },
          { variety: 'MTU-1010', scientificName: 'Oryza sativa' },
          { variety: 'BPT-5204 (Samba Mahsuri)', scientificName: 'Oryza sativa' },
          { variety: 'Pusa Basmati 1121', scientificName: 'Oryza sativa' },
          { variety: 'Pusa Basmati 1509', scientificName: 'Oryza sativa' },
          { variety: 'Pusa Basmati 1718', scientificName: 'Oryza sativa' },
          { variety: 'PB-1', scientificName: 'Oryza sativa' },
          { variety: 'CR Dhan 310', scientificName: 'Oryza sativa' },
          { variety: 'Sahbhagi Dhan', scientificName: 'Oryza sativa' },
          { variety: 'Naveen', scientificName: 'Oryza sativa' },
          { variety: 'Jaya', scientificName: 'Oryza sativa' },
          { variety: 'Ratna', scientificName: 'Oryza sativa' },
          { variety: 'ADT 43', scientificName: 'Oryza sativa' },
          { variety: 'CO 51', scientificName: 'Oryza sativa' },
          { variety: 'Improved White Ponni', scientificName: 'Oryza sativa' },
          { variety: 'Kalanamak', scientificName: 'Oryza sativa' },
          { variety: 'Gobindobhog', scientificName: 'Oryza sativa' },
        ],
      },
      {
        category: 'Wheat',
        varieties: [
          { variety: 'HD 2967', scientificName: 'Triticum aestivum' },
          { variety: 'HD 3086', scientificName: 'Triticum aestivum' },
          { variety: 'PBW 550', scientificName: 'Triticum aestivum' },
          { variety: 'PBW 725', scientificName: 'Triticum aestivum' },
          { variety: 'DBW 187', scientificName: 'Triticum aestivum' },
          { variety: 'HI 8713', scientificName: 'Triticum durum' },
        ],
      },
      {
        category: 'Barley',
        varieties: [
          { variety: 'RD 2035', scientificName: 'Hordeum vulgare' },
          { variety: 'DWRUB 52', scientificName: 'Hordeum vulgare' },
        ],
      },
      {
        category: 'Maize',
        varieties: [
          { variety: 'DHM 117', scientificName: 'Zea mays' },
          { variety: 'HQPM-1', scientificName: 'Zea mays' },
          { variety: 'African Tall', scientificName: 'Zea mays' },
          { variety: 'Vivek QPM 9', scientificName: 'Zea mays' },
        ],
      },
    ],
  },
  {
    niche: 'Millets',
    categories: [
      {
        category: 'Sorghum (Jowar)',
        varieties: [
          { variety: 'CSV 15', scientificName: 'Sorghum bicolor' },
          { variety: 'CSV 27', scientificName: 'Sorghum bicolor' },
          { variety: 'M35-1 (Maldandi)', scientificName: 'Sorghum bicolor' },
        ],
      },
      {
        category: 'Pearl Millet (Bajra)',
        varieties: [
          { variety: 'HHB 67 Improved', scientificName: 'Cenchrus americanus' },
          { variety: 'ICTP 8203', scientificName: 'Cenchrus americanus' },
          { variety: 'GHB 558', scientificName: 'Cenchrus americanus' },
        ],
      },
      {
        category: 'Finger Millet (Ragi)',
        varieties: [
          { variety: 'GPU 28', scientificName: 'Eleusine coracana' },
          { variety: 'GPU 67', scientificName: 'Eleusine coracana' },
          { variety: 'CO 15', scientificName: 'Eleusine coracana' },
        ],
      },
      {
        category: 'Foxtail Millet',
        varieties: [
          { variety: 'SiA 3085', scientificName: 'Setaria italica' },
          { variety: 'SiA 3156', scientificName: 'Setaria italica' },
        ],
      },
      {
        category: 'Little Millet',
        varieties: [
          { variety: 'OLM 203', scientificName: 'Panicum sumatrense' },
          { variety: 'JK-8', scientificName: 'Panicum sumatrense' },
        ],
      },
      {
        category: 'Kodo Millet',
        varieties: [{ variety: 'JK 48', scientificName: 'Paspalum scrobiculatum' }],
      },
      {
        category: 'Barnyard Millet',
        varieties: [
          { variety: 'VL 172', scientificName: 'Echinochloa frumentacea' },
          { variety: 'VL 207', scientificName: 'Echinochloa frumentacea' },
        ],
      },
      {
        category: 'Proso Millet',
        varieties: [{ variety: 'TNAU 145', scientificName: 'Panicum miliaceum' }],
      },
      {
        category: 'Browntop Millet',
        varieties: [{ variety: 'DGBM 1', scientificName: 'Urochloa ramosa' }],
      },
    ],
  },
  {
    niche: 'Pulses',
    categories: [
      {
        category: 'Chickpea',
        varieties: [
          { variety: 'JG 11', scientificName: 'Cicer arietinum' },
          { variety: 'JG 14', scientificName: 'Cicer arietinum' },
          { variety: 'JG 16', scientificName: 'Cicer arietinum' },
          { variety: 'Pusa 256', scientificName: 'Cicer arietinum' },
          { variety: 'Pusa 372', scientificName: 'Cicer arietinum' },
          { variety: 'KAK 2 (Kabuli)', scientificName: 'Cicer arietinum' },
          { variety: 'Vijay', scientificName: 'Cicer arietinum' },
          { variety: 'Annigeri-1', scientificName: 'Cicer arietinum' },
        ],
      },
      {
        category: 'Pigeon Pea',
        varieties: [
          { variety: 'ICPL 8711', scientificName: 'Cajanus cajan' },
          { variety: 'Maruti', scientificName: 'Cajanus cajan' },
          { variety: 'BSMR 736', scientificName: 'Cajanus cajan' },
          { variety: 'UPAS 120', scientificName: 'Cajanus cajan' },
          { variety: 'ICPH 2671', scientificName: 'Cajanus cajan' },
        ],
      },
      {
        category: 'Green Gram',
        varieties: [
          { variety: 'Pusa Vishal', scientificName: 'Vigna radiata' },
          { variety: 'Pusa Ratna', scientificName: 'Vigna radiata' },
          { variety: 'SML 668', scientificName: 'Vigna radiata' },
          { variety: 'Samrat', scientificName: 'Vigna radiata' },
          { variety: 'IPM 02-3', scientificName: 'Vigna radiata' },
        ],
      },
      {
        category: 'Black Gram',
        varieties: [
          { variety: 'PU 31', scientificName: 'Vigna mungo' },
          { variety: 'LBG 752', scientificName: 'Vigna mungo' },
          { variety: 'T-9', scientificName: 'Vigna mungo' },
          { variety: 'Pant U-31', scientificName: 'Vigna mungo' },
          { variety: 'VBN 8', scientificName: 'Vigna mungo' },
        ],
      },
      {
        category: 'Lentil (Masur)',
        varieties: [
          { variety: 'K-75', scientificName: 'Lens culinaris' },
          { variety: 'PL 406', scientificName: 'Lens culinaris' },
          { variety: 'Pusa Vaibhav', scientificName: 'Lens culinaris' },
          { variety: 'IPL 316', scientificName: 'Lens culinaris' },
        ],
      },
      {
        category: 'Field Pea',
        varieties: [
          { variety: 'Rachna', scientificName: 'Pisum sativum' },
          { variety: 'HFP 4', scientificName: 'Pisum sativum' },
          { variety: 'Aparna', scientificName: 'Pisum sativum' },
        ],
      },
      {
        category: 'Cowpea',
        varieties: [
          { variety: 'Pusa Komal', scientificName: 'Vigna unguiculata' },
          { variety: 'C-152', scientificName: 'Vigna unguiculata' },
          { variety: 'Kashi Kanchan', scientificName: 'Vigna unguiculata' },
        ],
      },
      {
        category: 'Horse Gram',
        varieties: [
          { variety: 'PHG 9', scientificName: 'Macrotyloma uniflorum' },
          { variety: 'AK-21', scientificName: 'Macrotyloma uniflorum' },
        ],
      },
      {
        category: 'Moth Bean',
        varieties: [
          { variety: 'RMO 40', scientificName: 'Vigna aconitifolia' },
          { variety: 'RMO 225', scientificName: 'Vigna aconitifolia' },
        ],
      },
      {
        category: 'Rajma (Kidney Bean)',
        varieties: [
          { variety: 'Jammu Rajma', scientificName: 'Phaseolus vulgaris' },
          { variety: 'Chitra', scientificName: 'Phaseolus vulgaris' },
          { variety: 'Arun', scientificName: 'Phaseolus vulgaris' },
        ],
      },
      {
        category: 'Rice Bean',
        varieties: [{ variety: 'RBL 6', scientificName: 'Vigna umbellata' }],
      },
      {
        category: 'Lablab (Hyacinth Bean)',
        varieties: [
          { variety: 'Arka Jay', scientificName: 'Lablab purpureus' },
          { variety: 'Arka Vijay', scientificName: 'Lablab purpureus' },
        ],
      },
    ],
  },
  {
    niche: 'Oilseeds',
    categories: [
      {
        category: 'Groundnut',
        varieties: [
          { variety: 'JL 24', scientificName: 'Arachis hypogaea' },
          { variety: 'TMV 2', scientificName: 'Arachis hypogaea' },
          { variety: 'Kadiri 6', scientificName: 'Arachis hypogaea' },
          { variety: 'Kadiri 9', scientificName: 'Arachis hypogaea' },
          { variety: 'GG 20', scientificName: 'Arachis hypogaea' },
          { variety: 'TAG 24', scientificName: 'Arachis hypogaea' },
          { variety: 'ICGV 91114', scientificName: 'Arachis hypogaea' },
        ],
      },
      {
        category: 'Soybean',
        varieties: [
          { variety: 'JS 335', scientificName: 'Glycine max' },
          { variety: 'JS 95-60', scientificName: 'Glycine max' },
          { variety: 'JS 20-29', scientificName: 'Glycine max' },
          { variety: 'NRC 37', scientificName: 'Glycine max' },
          { variety: 'MACS 1407', scientificName: 'Glycine max' },
          { variety: 'RVS 2001-4', scientificName: 'Glycine max' },
        ],
      },
      {
        category: 'Mustard',
        varieties: [
          { variety: 'Varuna', scientificName: 'Brassica juncea' },
          { variety: 'Pusa Bold', scientificName: 'Brassica juncea' },
          { variety: 'Pusa Mustard 25', scientificName: 'Brassica juncea' },
          { variety: 'Pusa Vijay', scientificName: 'Brassica juncea' },
        ],
      },
      {
        category: 'Rapeseed',
        varieties: [{ variety: 'TL 15', scientificName: 'Brassica rapa' }],
      },
      {
        category: 'Yellow Sarson',
        varieties: [{ variety: 'YST 151', scientificName: 'Brassica rapa' }],
      },
      {
        category: 'Sunflower',
        varieties: [
          { variety: 'Morden', scientificName: 'Helianthus annuus' },
          { variety: 'KBSH 44', scientificName: 'Helianthus annuus' },
          { variety: 'KBSH 53', scientificName: 'Helianthus annuus' },
          { variety: 'DRSH 1', scientificName: 'Helianthus annuus' },
        ],
      },
      {
        category: 'Sesame',
        varieties: [
          { variety: 'TMV 7', scientificName: 'Sesamum indicum' },
          { variety: 'Swetha Til', scientificName: 'Sesamum indicum' },
          { variety: 'YLM 66', scientificName: 'Sesamum indicum' },
          { variety: 'TC 25', scientificName: 'Sesamum indicum' },
        ],
      },
      {
        category: 'Castor',
        varieties: [
          { variety: 'GCH 7', scientificName: 'Ricinus communis' },
          { variety: 'GCH 8', scientificName: 'Ricinus communis' },
          { variety: '48-1', scientificName: 'Ricinus communis' },
        ],
      },
      {
        category: 'Safflower',
        varieties: [
          { variety: 'NARI 6', scientificName: 'Carthamus tinctorius' },
          { variety: 'A-1', scientificName: 'Carthamus tinctorius' },
        ],
      },
      {
        category: 'Linseed',
        varieties: [
          { variety: 'T 397', scientificName: 'Linum usitatissimum' },
          { variety: 'JLS 95', scientificName: 'Linum usitatissimum' },
        ],
      },
      {
        category: 'Niger Seed',
        varieties: [
          { variety: 'JNS 28', scientificName: 'Guizotia abyssinica' },
          { variety: 'IGP 76', scientificName: 'Guizotia abyssinica' },
        ],
      },
      {
        category: 'Oil Palm',
        varieties: [{ variety: 'Tenera Hybrid', scientificName: 'Elaeis guineensis' }],
      },
      {
        category: 'Coconut',
        varieties: [
          { variety: 'West Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'East Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'Chowghat', scientificName: 'Cocos nucifera' },
        ],
      },
    ],
  },
  {
    niche: 'Sugar Crop',
    categories: [
      {
        category: 'Sugarcane',
        varieties: [
          { variety: 'Co 0238', scientificName: 'Saccharum officinarum' },
          { variety: 'Co 86032', scientificName: 'Saccharum officinarum' },
          { variety: 'Co 0118', scientificName: 'Saccharum officinarum' },
          { variety: 'Co 98014', scientificName: 'Saccharum officinarum' },
          { variety: 'CoC 671', scientificName: 'Saccharum officinarum' },
        ],
      },
      {
        category: 'Sugar Beet',
        varieties: [{ variety: 'LS-6', scientificName: 'Beta vulgaris' }],
      },
      {
        category: 'Sweet Sorghum',
        varieties: [{ variety: 'CSV 19SS', scientificName: 'Sorghum bicolor' }],
      },
    ],
  },
  {
    niche: 'Fiber Crop',
    categories: [
      {
        category: 'Cotton',
        varieties: [
          { variety: 'Bunny Bt', scientificName: 'Gossypium hirsutum' },
          { variety: 'RCH 2 Bt', scientificName: 'Gossypium hirsutum' },
          { variety: 'Brahma Bt', scientificName: 'Gossypium hirsutum' },
          { variety: 'Suraj', scientificName: 'Gossypium arboreum' },
          { variety: 'AKA 8401', scientificName: 'Gossypium arboreum' },
        ],
      },
      {
        category: 'Jute (White)',
        varieties: [
          { variety: 'JRC 321', scientificName: 'Corchorus capsularis' },
          { variety: 'JRC 7447', scientificName: 'Corchorus capsularis' },
        ],
      },
      {
        category: 'Jute (Tossa)',
        varieties: [
          { variety: 'JRO 524', scientificName: 'Corchorus olitorius' },
          { variety: 'JRO 204', scientificName: 'Corchorus olitorius' },
        ],
      },
      {
        category: 'Mesta',
        varieties: [
          { variety: 'HS 4288', scientificName: 'Hibiscus cannabinus' },
          { variety: 'AMV 5', scientificName: 'Hibiscus sabdariffa' },
        ],
      },
      {
        category: 'Sunn Hemp',
        varieties: [{ variety: 'SH-4', scientificName: 'Crotalaria juncea' }],
      },
      {
        category: 'Flax (Fiber)',
        varieties: [{ variety: 'Shikha', scientificName: 'Linum usitatissimum' }],
      },
    ],
  },
  {
    niche: 'Cash Crop',
    categories: [
      {
        category: 'Tobacco',
        varieties: [
          { variety: 'Kanchan', scientificName: 'Nicotiana tabacum' },
          { variety: 'CTRI Special', scientificName: 'Nicotiana tabacum' },
        ],
      },
      {
        category: 'Bidi Tobacco',
        varieties: [{ variety: 'Nandyal Type', scientificName: 'Nicotiana tabacum' }],
      },
      {
        category: 'Rubber',
        varieties: [
          { variety: 'RRII 105', scientificName: 'Hevea brasiliensis' },
          { variety: 'RRII 430', scientificName: 'Hevea brasiliensis' },
        ],
      },
      {
        category: 'Cocoa',
        varieties: [
          { variety: 'VTLCC 1', scientificName: 'Theobroma cacao' },
          { variety: 'CCRP 8', scientificName: 'Theobroma cacao' },
        ],
      },
      {
        category: 'Indigo',
        varieties: [{ variety: 'Natural Indigo', scientificName: 'Indigofera tinctoria' }],
      },
      {
        category: 'Henna',
        varieties: [{ variety: 'Maru Henna', scientificName: 'Lawsonia inermis' }],
      },
      {
        category: 'Arecanut',
        varieties: [
          { variety: 'Mangala', scientificName: 'Areca catechu' },
          { variety: 'Mohitnagar', scientificName: 'Areca catechu' },
        ],
      },
      {
        category: 'Betel Vine',
        varieties: [
          { variety: 'Magahi', scientificName: 'Piper betle' },
          { variety: 'Banarasi', scientificName: 'Piper betle' },
        ],
      },
      {
        category: 'Mulberry',
        varieties: [
          { variety: 'V1', scientificName: 'Morus alba' },
          { variety: 'S36', scientificName: 'Morus alba' },
        ],
      },
    ],
  },
  {
    niche: 'Fruits',
    categories: [
      {
        category: 'Mango',
        varieties: [
          { variety: 'Banganapalli', scientificName: 'Mangifera indica' },
          { variety: 'Alphonso', scientificName: 'Mangifera indica' },
          { variety: 'Kesar', scientificName: 'Mangifera indica' },
          { variety: 'Dasheri', scientificName: 'Mangifera indica' },
          { variety: 'Langra', scientificName: 'Mangifera indica' },
          { variety: 'Totapuri', scientificName: 'Mangifera indica' },
          { variety: 'Neelam', scientificName: 'Mangifera indica' },
          { variety: 'Mallika', scientificName: 'Mangifera indica' },
          { variety: 'Amrapali', scientificName: 'Mangifera indica' },
          { variety: 'Himsagar', scientificName: 'Mangifera indica' },
          { variety: 'Chausa', scientificName: 'Mangifera indica' },
          { variety: 'Bombay Green', scientificName: 'Mangifera indica' },
          { variety: 'Suvarnarekha', scientificName: 'Mangifera indica' },
          { variety: 'Imam Pasand', scientificName: 'Mangifera indica' },
          { variety: 'Malgova', scientificName: 'Mangifera indica' },
          { variety: 'Sindhura', scientificName: 'Mangifera indica' },
          { variety: 'Arka Puneet', scientificName: 'Mangifera indica' },
          { variety: 'Arka Aruna', scientificName: 'Mangifera indica' },
          { variety: 'Fernandin', scientificName: 'Mangifera indica' },
        ],
      },
      {
        category: 'Banana',
        varieties: [
          { variety: 'Dwarf Cavendish', scientificName: 'Musa spp.' },
          { variety: 'Grand Naine', scientificName: 'Musa spp.' },
          { variety: 'Robusta', scientificName: 'Musa spp.' },
          { variety: 'Nendran', scientificName: 'Musa spp.' },
          { variety: 'Rasthali', scientificName: 'Musa spp.' },
          { variety: 'Poovan', scientificName: 'Musa spp.' },
          { variety: 'Monthan', scientificName: 'Musa spp.' },
          { variety: 'Red Banana', scientificName: 'Musa spp.' },
          { variety: 'Karpuravalli', scientificName: 'Musa spp.' },
          { variety: 'Virupakshi', scientificName: 'Musa spp.' },
        ],
      },
      {
        category: 'Guava',
        varieties: [
          { variety: 'Allahabad Safeda', scientificName: 'Psidium guajava' },
          { variety: 'Lalit', scientificName: 'Psidium guajava' },
          { variety: 'Lucknow-49', scientificName: 'Psidium guajava' },
          { variety: 'Shweta', scientificName: 'Psidium guajava' },
          { variety: 'Arka Kiran', scientificName: 'Psidium guajava' },
          { variety: 'Arka Mridula', scientificName: 'Psidium guajava' },
          { variety: 'Hisar Safeda', scientificName: 'Psidium guajava' },
          { variety: 'Hisar Surkha', scientificName: 'Psidium guajava' },
        ],
      },
      {
        category: 'Grapes',
        varieties: [
          { variety: 'Thompson Seedless', scientificName: 'Vitis vinifera' },
          { variety: 'Sharad Seedless', scientificName: 'Vitis vinifera' },
          { variety: 'Sonaka', scientificName: 'Vitis vinifera' },
          { variety: 'Tas-A-Ganesh', scientificName: 'Vitis vinifera' },
          { variety: 'Bangalore Blue', scientificName: 'Vitis vinifera' },
          { variety: 'Flame Seedless', scientificName: 'Vitis vinifera' },
          { variety: 'Anab-e-Shahi', scientificName: 'Vitis vinifera' },
          { variety: 'Manik Chaman', scientificName: 'Vitis vinifera' },
        ],
      },
      {
        category: 'Citrus',
        varieties: [
          { variety: 'Nagpur Mandarin', scientificName: 'Citrus spp.' },
          { variety: 'Coorg Mandarin', scientificName: 'Citrus spp.' },
          { variety: 'Khasi Mandarin', scientificName: 'Citrus spp.' },
          { variety: 'Kinnow', scientificName: 'Citrus spp.' },
          { variety: 'Mosambi', scientificName: 'Citrus spp.' },
          { variety: 'Kagzi Lime', scientificName: 'Citrus spp.' },
          { variety: 'Eureka Lemon', scientificName: 'Citrus spp.' },
          { variety: 'Balaji Lemon', scientificName: 'Citrus spp.' },
        ],
      },
      {
        category: 'Apple',
        varieties: [
          { variety: 'Red Delicious', scientificName: 'Malus domestica' },
          { variety: 'Royal Delicious', scientificName: 'Malus domestica' },
          { variety: 'Rich-A-Red', scientificName: 'Malus domestica' },
          { variety: 'Golden Delicious', scientificName: 'Malus domestica' },
          { variety: 'Gala', scientificName: 'Malus domestica' },
          { variety: 'Fuji', scientificName: 'Malus domestica' },
          { variety: 'Ambri', scientificName: 'Malus domestica' },
          { variety: 'Tydeman', scientificName: 'Malus domestica' },
        ],
      },
      {
        category: 'Pomegranate',
        varieties: [
          { variety: 'Bhagwa', scientificName: 'Punica granatum' },
          { variety: 'Ganesh', scientificName: 'Punica granatum' },
          { variety: 'Mridula', scientificName: 'Punica granatum' },
          { variety: 'Arakta', scientificName: 'Punica granatum' },
          { variety: 'Ruby', scientificName: 'Punica granatum' },
          { variety: 'Jyoti', scientificName: 'Punica granatum' },
        ],
      },
      {
        category: 'Papaya',
        varieties: [
          { variety: 'Red Lady', scientificName: 'Carica papaya' },
          { variety: 'Pusa Delicious', scientificName: 'Carica papaya' },
          { variety: 'Pusa Nanha', scientificName: 'Carica papaya' },
          { variety: 'Surya', scientificName: 'Carica papaya' },
          { variety: 'Arka Prabhat', scientificName: 'Carica papaya' },
          { variety: 'CO-7', scientificName: 'Carica papaya' },
        ],
      },
      {
        category: 'Sapota',
        varieties: [
          { variety: 'Kalipatti', scientificName: 'Manilkara zapota' },
          { variety: 'Cricket Ball', scientificName: 'Manilkara zapota' },
          { variety: 'PKM-1', scientificName: 'Manilkara zapota' },
          { variety: 'DHS-1', scientificName: 'Manilkara zapota' },
        ],
      },
      {
        category: 'Jackfruit',
        varieties: [
          { variety: 'Singapore', scientificName: 'Artocarpus heterophyllus' },
          { variety: 'Konkan Prolific', scientificName: 'Artocarpus heterophyllus' },
          { variety: 'Muttom Varikka', scientificName: 'Artocarpus heterophyllus' },
          { variety: 'Local Soft Flesh', scientificName: 'Artocarpus heterophyllus' },
        ],
      },
      {
        category: 'Litchi',
        varieties: [
          { variety: 'Shahi', scientificName: 'Litchi chinensis' },
          { variety: 'China', scientificName: 'Litchi chinensis' },
          { variety: 'Rose Scented', scientificName: 'Litchi chinensis' },
          { variety: 'Bombai', scientificName: 'Litchi chinensis' },
        ],
      },
      {
        category: 'Pineapple',
        varieties: [
          { variety: 'Kew', scientificName: 'Ananas comosus' },
          { variety: 'Queen', scientificName: 'Ananas comosus' },
          { variety: 'Mauritius', scientificName: 'Ananas comosus' },
          { variety: 'MD-2', scientificName: 'Ananas comosus' },
        ],
      },
      {
        category: 'Aonla',
        varieties: [
          { variety: 'NA-7', scientificName: 'Phyllanthus emblica' },
          { variety: 'NA-10', scientificName: 'Phyllanthus emblica' },
          { variety: 'Krishna', scientificName: 'Phyllanthus emblica' },
          { variety: 'Kanchan', scientificName: 'Phyllanthus emblica' },
          { variety: 'Chakaiya', scientificName: 'Phyllanthus emblica' },
        ],
      },
      {
        category: 'Ber',
        varieties: [
          { variety: 'Umran', scientificName: 'Ziziphus mauritiana' },
          { variety: 'Gola', scientificName: 'Ziziphus mauritiana' },
          { variety: 'Seb', scientificName: 'Ziziphus mauritiana' },
          { variety: 'Kaithali', scientificName: 'Ziziphus mauritiana' },
        ],
      },
      {
        category: 'Custard Apple',
        varieties: [
          { variety: 'Balanagar', scientificName: 'Annona squamosa' },
          { variety: 'Arka Sahan', scientificName: 'Annona squamosa' },
          { variety: 'Mammoth', scientificName: 'Annona squamosa' },
        ],
      },
      {
        category: 'Coconut',
        varieties: [
          { variety: 'West Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'East Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'Chowghat Orange Dwarf', scientificName: 'Cocos nucifera' },
          { variety: 'Malayan Yellow Dwarf', scientificName: 'Cocos nucifera' },
          { variety: 'Kalpa Sree', scientificName: 'Cocos nucifera' },
        ],
      },
      {
        category: 'Pear',
        varieties: [
          { variety: 'Patharnakh', scientificName: 'Pyrus communis' },
          { variety: 'Bartlett', scientificName: 'Pyrus communis' },
        ],
      },
      {
        category: 'Peach',
        varieties: [
          { variety: 'Shan-e-Punjab', scientificName: 'Prunus persica' },
          { variety: 'Flordasun', scientificName: 'Prunus persica' },
        ],
      },
      {
        category: 'Plum',
        varieties: [
          { variety: 'Santa Rosa', scientificName: 'Prunus domestica' },
          { variety: 'Kala Amritsari', scientificName: 'Prunus domestica' },
        ],
      },
      {
        category: 'Strawberry',
        varieties: [
          { variety: 'Chandler', scientificName: 'Fragaria × ananassa' },
          { variety: 'Winter Dawn', scientificName: 'Fragaria × ananassa' },
        ],
      },
      {
        category: 'Kiwi',
        varieties: [
          { variety: 'Hayward', scientificName: 'Actinidia deliciosa' },
          { variety: 'Allison', scientificName: 'Actinidia deliciosa' },
        ],
      },
      {
        category: 'Dragon Fruit',
        varieties: [
          { variety: 'White Flesh', scientificName: 'Selenicereus undatus' },
          { variety: 'Red Flesh', scientificName: 'Selenicereus undatus' },
        ],
      },
      {
        category: 'Fig',
        varieties: [
          { variety: 'Poona Fig', scientificName: 'Ficus carica' },
          { variety: 'Deanna', scientificName: 'Ficus carica' },
        ],
      },
      {
        category: 'Bael',
        varieties: [
          { variety: 'NB-5', scientificName: 'Aegle marmelos' },
          { variety: 'Pant Shivani', scientificName: 'Aegle marmelos' },
        ],
      },
      {
        category: 'Karonda',
        varieties: [
          { variety: 'Pant Manohar', scientificName: 'Carissa carandas' },
          { variety: 'Konkan Bold', scientificName: 'Carissa carandas' },
        ],
      },
      {
        category: 'Jamun',
        varieties: [
          { variety: 'Ra Jamun', scientificName: 'Syzygium cumini' },
          { variety: 'Goma Priyanka', scientificName: 'Syzygium cumini' },
        ],
      },
    ],
  },
  {
    niche: 'Vegetables',
    categories: [
      {
        category: 'Tomato',
        varieties: [
          { variety: 'Pusa Ruby', scientificName: 'Solanum lycopersicum' },
          { variety: 'Pusa Rohini', scientificName: 'Solanum lycopersicum' },
          { variety: 'Arka Rakshak', scientificName: 'Solanum lycopersicum' },
          { variety: 'Arka Vikas', scientificName: 'Solanum lycopersicum' },
          { variety: 'Arka Saurabh', scientificName: 'Solanum lycopersicum' },
          { variety: 'Arka Abha', scientificName: 'Solanum lycopersicum' },
          { variety: 'Arka Meghali', scientificName: 'Solanum lycopersicum' },
          { variety: 'Sakthi', scientificName: 'Solanum lycopersicum' },
        ],
      },
      {
        category: 'Brinjal',
        varieties: [
          { variety: 'Pusa Purple Long', scientificName: 'Solanum melongena' },
          { variety: 'Pusa Purple Cluster', scientificName: 'Solanum melongena' },
          { variety: 'Arka Nidhi', scientificName: 'Solanum melongena' },
          { variety: 'Arka Navneet', scientificName: 'Solanum melongena' },
          { variety: 'Arka Kusumakar', scientificName: 'Solanum melongena' },
          { variety: 'CO-2', scientificName: 'Solanum melongena' },
          { variety: 'PLR-1', scientificName: 'Solanum melongena' },
        ],
      },
      {
        category: 'Chilli',
        varieties: [
          { variety: 'Guntur Sannam', scientificName: 'Capsicum annuum' },
          { variety: 'Byadgi', scientificName: 'Capsicum annuum' },
          { variety: 'Pusa Jwala', scientificName: 'Capsicum annuum' },
          { variety: 'Pusa Sadabahar', scientificName: 'Capsicum annuum' },
          { variety: 'Arka Lohit', scientificName: 'Capsicum annuum' },
          { variety: 'Kashi Anmol', scientificName: 'Capsicum annuum' },
          { variety: 'Pant C-1', scientificName: 'Capsicum annuum' },
        ],
      },
      {
        category: 'Potato',
        varieties: [
          { variety: 'Kufri Jyoti', scientificName: 'Solanum tuberosum' },
          { variety: 'Kufri Pukhraj', scientificName: 'Solanum tuberosum' },
          { variety: 'Kufri Bahar', scientificName: 'Solanum tuberosum' },
          { variety: 'Kufri Chipsona-1', scientificName: 'Solanum tuberosum' },
          { variety: 'Kufri Surya', scientificName: 'Solanum tuberosum' },
          { variety: 'Kufri Khyati', scientificName: 'Solanum tuberosum' },
        ],
      },
      {
        category: 'Onion',
        varieties: [
          { variety: 'Nasik Red', scientificName: 'Allium cepa' },
          { variety: 'Arka Kalyan', scientificName: 'Allium cepa' },
          { variety: 'Arka Niketan', scientificName: 'Allium cepa' },
          { variety: 'Agrifound Dark Red', scientificName: 'Allium cepa' },
          { variety: 'Bhima Super', scientificName: 'Allium cepa' },
          { variety: 'Pusa Red', scientificName: 'Allium cepa' },
        ],
      },
      {
        category: 'Garlic',
        varieties: [
          { variety: 'Yamuna Safed', scientificName: 'Allium sativum' },
          { variety: 'Agrifound Parvati', scientificName: 'Allium sativum' },
        ],
      },
      {
        category: 'Cabbage',
        varieties: [
          { variety: 'Golden Acre', scientificName: 'Brassica oleracea var. capitata' },
          { variety: 'Pride of India', scientificName: 'Brassica oleracea var. capitata' },
          { variety: 'Pusa Drumhead', scientificName: 'Brassica oleracea var. capitata' },
          { variety: 'Green Express', scientificName: 'Brassica oleracea var. capitata' },
        ],
      },
      {
        category: 'Cauliflower',
        varieties: [
          { variety: 'Pusa Snowball K-1', scientificName: 'Brassica oleracea var. botrytis' },
          { variety: 'Pusa Sharad', scientificName: 'Brassica oleracea var. botrytis' },
          { variety: 'Pusa Hybrid-2', scientificName: 'Brassica oleracea var. botrytis' },
          { variety: 'Pant Gobhi-3', scientificName: 'Brassica oleracea var. botrytis' },
        ],
      },
      {
        category: 'Broccoli',
        varieties: [
          { variety: 'Palam Samridhi', scientificName: 'Brassica oleracea var. italica' },
          { variety: 'Green Magic', scientificName: 'Brassica oleracea var. italica' },
          { variety: 'Fiesta', scientificName: 'Brassica oleracea var. italica' },
        ],
      },
      {
        category: 'Carrot',
        varieties: [
          { variety: 'Pusa Rudhira', scientificName: 'Daucus carota' },
          { variety: 'Pusa Kesar', scientificName: 'Daucus carota' },
          { variety: 'Nantes', scientificName: 'Daucus carota' },
          { variety: 'Hisar Gairic', scientificName: 'Daucus carota' },
        ],
      },
      {
        category: 'Radish',
        varieties: [
          { variety: 'Pusa Chetki', scientificName: 'Raphanus sativus' },
          { variety: 'Pusa Himani', scientificName: 'Raphanus sativus' },
          { variety: 'Japanese White', scientificName: 'Raphanus sativus' },
          { variety: 'Punjab Safed', scientificName: 'Raphanus sativus' },
        ],
      },
      {
        category: 'Beetroot',
        varieties: [
          { variety: 'Crimson Globe', scientificName: 'Beta vulgaris' },
          { variety: 'Detroit Dark Red', scientificName: 'Beta vulgaris' },
        ],
      },
      {
        category: 'Turnip',
        varieties: [
          { variety: 'Purple Top', scientificName: 'Brassica rapa' },
          { variety: 'Snowball', scientificName: 'Brassica rapa' },
        ],
      },
      {
        category: 'Okra',
        varieties: [
          { variety: 'Arka Anamika', scientificName: 'Abelmoschus esculentus' },
          { variety: 'Parbhani Kranti', scientificName: 'Abelmoschus esculentus' },
          { variety: 'Varsha Uphar', scientificName: 'Abelmoschus esculentus' },
          { variety: 'Pusa Sawani', scientificName: 'Abelmoschus esculentus' },
          { variety: 'Kashi Kranti', scientificName: 'Abelmoschus esculentus' },
        ],
      },
      {
        category: 'Pea',
        varieties: [
          { variety: 'Arkel', scientificName: 'Pisum sativum' },
          { variety: 'Azad P-1', scientificName: 'Pisum sativum' },
          { variety: 'Bonneville', scientificName: 'Pisum sativum' },
          { variety: 'Lincoln', scientificName: 'Pisum sativum' },
        ],
      },
      {
        category: 'French Bean',
        varieties: [
          { variety: 'Arka Komal', scientificName: 'Phaseolus vulgaris' },
          { variety: 'Contender', scientificName: 'Phaseolus vulgaris' },
          { variety: 'Premier', scientificName: 'Phaseolus vulgaris' },
        ],
      },
      {
        category: 'Cowpea (Vegetable)',
        varieties: [
          { variety: 'Pusa Komal', scientificName: 'Vigna unguiculata' },
          { variety: 'Kashi Kanchan', scientificName: 'Vigna unguiculata' },
          { variety: 'Arka Garima', scientificName: 'Vigna unguiculata' },
        ],
      },
      {
        category: 'Bottle Gourd',
        varieties: [
          { variety: 'Pusa Naveen', scientificName: 'Lagenaria siceraria' },
          { variety: 'Pusa Santushti', scientificName: 'Lagenaria siceraria' },
          { variety: 'Pusa Bahar', scientificName: 'Lagenaria siceraria' },
        ],
      },
      {
        category: 'Bitter Gourd',
        varieties: [
          { variety: 'Pusa Do Mausami', scientificName: 'Momordica charantia' },
          { variety: 'Arka Harit', scientificName: 'Momordica charantia' },
          { variety: 'Priya', scientificName: 'Momordica charantia' },
        ],
      },
      {
        category: 'Ridge Gourd',
        varieties: [
          { variety: 'Arka Sumeet', scientificName: 'Luffa acutangula' },
          { variety: 'Pusa Nasdar', scientificName: 'Luffa acutangula' },
        ],
      },
      {
        category: 'Sponge Gourd',
        varieties: [
          { variety: 'Pusa Chikni', scientificName: 'Luffa cylindrica' },
          { variety: 'Satputia', scientificName: 'Luffa cylindrica' },
        ],
      },
      {
        category: 'Pumpkin',
        varieties: [
          { variety: 'Arka Chandan', scientificName: 'Cucurbita moschata' },
          { variety: 'Ambili', scientificName: 'Cucurbita moschata' },
        ],
      },
      {
        category: 'Ash Gourd',
        varieties: [
          { variety: 'CO-1', scientificName: 'Benincasa hispida' },
          { variety: 'Indu', scientificName: 'Benincasa hispida' },
        ],
      },
      {
        category: 'Snake Gourd',
        varieties: [
          { variety: 'KAU Local', scientificName: 'Trichosanthes cucumerina' },
          { variety: 'CO-2', scientificName: 'Trichosanthes cucumerina' },
        ],
      },
      {
        category: 'Cucumber',
        varieties: [
          { variety: 'Poinsette', scientificName: 'Cucumis sativus' },
          { variety: 'Pusa Uday', scientificName: 'Cucumis sativus' },
          { variety: 'Pusa Barkha', scientificName: 'Cucumis sativus' },
        ],
      },
      {
        category: 'Muskmelon',
        varieties: [
          { variety: 'Pusa Madhuras', scientificName: 'Cucumis melo' },
          { variety: 'Hara Madhu', scientificName: 'Cucumis melo' },
        ],
      },
      {
        category: 'Watermelon',
        varieties: [
          { variety: 'Arka Manik', scientificName: 'Citrullus lanatus' },
          { variety: 'Sugar Baby', scientificName: 'Citrullus lanatus' },
          { variety: 'Asahi Yamato', scientificName: 'Citrullus lanatus' },
        ],
      },
      {
        category: 'Sweet Potato',
        varieties: [
          { variety: 'Sree Arun', scientificName: 'Ipomoea batatas' },
          { variety: 'Sree Kanaka', scientificName: 'Ipomoea batatas' },
        ],
      },
      {
        category: 'Cassava',
        varieties: [
          { variety: 'Sree Vijaya', scientificName: 'Manihot esculenta' },
          { variety: 'Sree Prakash', scientificName: 'Manihot esculenta' },
        ],
      },
      {
        category: 'Elephant Foot Yam',
        varieties: [
          { variety: 'Gajendra', scientificName: 'Amorphophallus paeoniifolius' },
          { variety: 'Sree Padma', scientificName: 'Amorphophallus paeoniifolius' },
        ],
      },
      {
        category: 'Colocasia',
        varieties: [
          { variety: 'Muktakeshi', scientificName: 'Colocasia esculenta' },
          { variety: 'Narendra Colocasia-1', scientificName: 'Colocasia esculenta' },
        ],
      },
      {
        category: 'Drumstick',
        varieties: [
          { variety: 'PKM-1', scientificName: 'Moringa oleifera' },
          { variety: 'PKM-2', scientificName: 'Moringa oleifera' },
          { variety: 'Bhagya', scientificName: 'Moringa oleifera' },
        ],
      },
    ],
  },
  {
    niche: 'Spices & Condiments',
    categories: [
      {
        category: 'Black Pepper',
        varieties: [
          { variety: 'Panniyur-1', scientificName: 'Piper nigrum' },
          { variety: 'Panniyur-5', scientificName: 'Piper nigrum' },
          { variety: 'Panniyur-7', scientificName: 'Piper nigrum' },
          { variety: 'Subhakara', scientificName: 'Piper nigrum' },
          { variety: 'Sreekara', scientificName: 'Piper nigrum' },
          { variety: 'Karimunda', scientificName: 'Piper nigrum' },
          { variety: 'Kottanadan', scientificName: 'Piper nigrum' },
          { variety: 'Tellicherry', scientificName: 'Piper nigrum' },
          { variety: 'Malabar', scientificName: 'Piper nigrum' },
        ],
      },
      {
        category: 'Cardamom',
        varieties: [
          { variety: 'Mudigere-1', scientificName: 'Elettaria cardamomum' },
          { variety: 'PV-1', scientificName: 'Elettaria cardamomum' },
          { variety: 'Njallani Green', scientificName: 'Elettaria cardamomum' },
          { variety: 'ICRI-2', scientificName: 'Elettaria cardamomum' },
          { variety: 'Malabar', scientificName: 'Elettaria cardamomum' },
          { variety: 'Mysore', scientificName: 'Elettaria cardamomum' },
        ],
      },
      {
        category: 'Turmeric',
        varieties: [
          { variety: 'Salem', scientificName: 'Curcuma longa' },
          { variety: 'Erode Local', scientificName: 'Curcuma longa' },
          { variety: 'Lakadong', scientificName: 'Curcuma longa' },
          { variety: 'Prabha', scientificName: 'Curcuma longa' },
          { variety: 'Pratibha', scientificName: 'Curcuma longa' },
          { variety: 'Roma', scientificName: 'Curcuma longa' },
          { variety: 'Suguna', scientificName: 'Curcuma longa' },
          { variety: 'Suvarna', scientificName: 'Curcuma longa' },
        ],
      },
      {
        category: 'Ginger',
        varieties: [
          { variety: 'Nadia', scientificName: 'Zingiber officinale' },
          { variety: 'Maran', scientificName: 'Zingiber officinale' },
          { variety: 'Rio-de-Janeiro', scientificName: 'Zingiber officinale' },
          { variety: 'Himachal', scientificName: 'Zingiber officinale' },
          { variety: 'IISR Varada', scientificName: 'Zingiber officinale' },
          { variety: 'IISR Mahima', scientificName: 'Zingiber officinale' },
        ],
      },
      {
        category: 'Chilli (Spice)',
        varieties: [
          { variety: 'Guntur Sannam', scientificName: 'Capsicum annuum' },
          { variety: 'Byadgi', scientificName: 'Capsicum annuum' },
          { variety: 'Kashmiri', scientificName: 'Capsicum annuum' },
          { variety: 'Pusa Jwala', scientificName: 'Capsicum annuum' },
          { variety: 'Pusa Sadabahar', scientificName: 'Capsicum annuum' },
          { variety: 'Arka Meghana', scientificName: 'Capsicum annuum' },
        ],
      },
      {
        category: 'Coriander',
        varieties: [
          { variety: 'CO-4', scientificName: 'Coriandrum sativum' },
          { variety: 'CO-5', scientificName: 'Coriandrum sativum' },
          { variety: 'Gujarat Coriander-2', scientificName: 'Coriandrum sativum' },
          { variety: 'Rajendra Swati', scientificName: 'Coriandrum sativum' },
          { variety: 'Sudha', scientificName: 'Coriandrum sativum' },
        ],
      },
      {
        category: 'Cumin',
        varieties: [
          { variety: 'GC-4', scientificName: 'Cuminum cyminum' },
          { variety: 'GC-5', scientificName: 'Cuminum cyminum' },
          { variety: 'RZ-19', scientificName: 'Cuminum cyminum' },
          { variety: 'RZ-223', scientificName: 'Cuminum cyminum' },
        ],
      },
      {
        category: 'Fennel',
        varieties: [
          { variety: 'GF-1', scientificName: 'Foeniculum vulgare' },
          { variety: 'GF-2', scientificName: 'Foeniculum vulgare' },
          { variety: 'RF-101', scientificName: 'Foeniculum vulgare' },
          { variety: 'Gujarat Fennel-1', scientificName: 'Foeniculum vulgare' },
        ],
      },
      {
        category: 'Fenugreek',
        varieties: [
          { variety: 'Pusa Early Bunching', scientificName: 'Trigonella foenum-graecum' },
          { variety: 'RMT-1', scientificName: 'Trigonella foenum-graecum' },
          { variety: 'Hisar Sonali', scientificName: 'Trigonella foenum-graecum' },
          { variety: 'Lam Selection-1', scientificName: 'Trigonella foenum-graecum' },
        ],
      },
      {
        category: 'Ajwain',
        varieties: [
          { variety: 'AA-1', scientificName: 'Trachyspermum ammi' },
          { variety: 'Pratap Ajwain', scientificName: 'Trachyspermum ammi' },
        ],
      },
      {
        category: 'Dill',
        varieties: [
          { variety: 'AD-1', scientificName: 'Anethum graveolens' },
          { variety: 'Gujarat Dill-1', scientificName: 'Anethum graveolens' },
        ],
      },
      {
        category: 'Mustard (Spice)',
        varieties: [
          { variety: 'Pusa Bold', scientificName: 'Brassica juncea' },
          { variety: 'Varuna', scientificName: 'Brassica juncea' },
          { variety: 'Pusa Mustard 25', scientificName: 'Brassica juncea' },
        ],
      },
      {
        category: 'Clove',
        varieties: [
          { variety: 'Zanzibar', scientificName: 'Syzygium aromaticum' },
          { variety: 'Sri Lankan', scientificName: 'Syzygium aromaticum' },
        ],
      },
      {
        category: 'Cinnamon',
        varieties: [
          { variety: 'Navashree', scientificName: 'Cinnamomum verum' },
          { variety: 'Konkan Special', scientificName: 'Cinnamomum verum' },
        ],
      },
      {
        category: 'Nutmeg',
        varieties: [
          { variety: 'IISR Vishwashree', scientificName: 'Myristica fragrans' },
          { variety: 'Konkan Special', scientificName: 'Myristica fragrans' },
        ],
      },
      {
        category: 'Vanilla',
        varieties: [
          { variety: 'Bourbon', scientificName: 'Vanilla planifolia' },
          { variety: 'Mexican', scientificName: 'Vanilla planifolia' },
        ],
      },
      {
        category: 'Saffron',
        varieties: [{ variety: 'Kashmiri Saffron', scientificName: 'Crocus sativus' }],
      },
      {
        category: 'Curry Leaf',
        varieties: [
          { variety: 'Suvasini', scientificName: 'Murraya koenigii' },
          { variety: 'DWD-1', scientificName: 'Murraya koenigii' },
        ],
      },
      {
        category: 'Bay Leaf',
        varieties: [{ variety: 'Local Himalayan', scientificName: 'Cinnamomum tamala' }],
      },
      {
        category: 'Star Anise',
        varieties: [{ variety: 'Arunachal', scientificName: 'Illicium verum' }],
      },
      {
        category: 'Tamarind',
        varieties: [
          { variety: 'PKM-1', scientificName: 'Tamarindus indica' },
          { variety: 'Urigam', scientificName: 'Tamarindus indica' },
        ],
      },
      {
        category: 'Garlic (Condiment)',
        varieties: [
          { variety: 'Yamuna Safed', scientificName: 'Allium sativum' },
          { variety: 'Agrifound Parvati', scientificName: 'Allium sativum' },
        ],
      },
      {
        category: 'Onion (Condiment)',
        varieties: [
          { variety: 'Bhima Super', scientificName: 'Allium cepa' },
          { variety: 'Agrifound Dark Red', scientificName: 'Allium cepa' },
        ],
      },
    ],
  },
  {
    niche: 'Plantation',
    categories: [
      {
        category: 'Tea',
        varieties: [
          { variety: 'TV-1', scientificName: 'Camellia sinensis' },
          { variety: 'TV-9', scientificName: 'Camellia sinensis' },
          { variety: 'TV-22', scientificName: 'Camellia sinensis' },
          { variety: 'TV-23', scientificName: 'Camellia sinensis' },
          { variety: 'TV-25', scientificName: 'Camellia sinensis' },
          { variety: 'TV-26', scientificName: 'Camellia sinensis' },
          { variety: 'TV-29', scientificName: 'Camellia sinensis' },
          { variety: 'UPASI-3', scientificName: 'Camellia sinensis' },
          { variety: 'UPASI-9', scientificName: 'Camellia sinensis' },
          { variety: 'B157', scientificName: 'Camellia sinensis' },
          { variety: 'Tocklai Vegetative', scientificName: 'Camellia sinensis' },
        ],
      },
      {
        category: 'Coffee (Arabica)',
        varieties: [
          { variety: 'S795', scientificName: 'Coffea arabica' },
          { variety: 'Selection 5', scientificName: 'Coffea arabica' },
          { variety: 'Chandragiri', scientificName: 'Coffea arabica' },
          { variety: 'Cauvery', scientificName: 'Coffea arabica' },
        ],
      },
      {
        category: 'Coffee (Robusta)',
        varieties: [
          { variety: 'Peridenya', scientificName: 'Coffea canephora' },
          { variety: 'CxR', scientificName: 'Coffea canephora' },
          { variety: 'S274', scientificName: 'Coffea canephora' },
        ],
      },
      {
        category: 'Cocoa',
        varieties: [
          { variety: 'VTLCC-1', scientificName: 'Theobroma cacao' },
          { variety: 'VTLCC-2', scientificName: 'Theobroma cacao' },
          { variety: 'CCRP-8', scientificName: 'Theobroma cacao' },
          { variety: 'CCRP-10', scientificName: 'Theobroma cacao' },
        ],
      },
      {
        category: 'Rubber',
        varieties: [
          { variety: 'RRII 105', scientificName: 'Hevea brasiliensis' },
          { variety: 'RRII 203', scientificName: 'Hevea brasiliensis' },
          { variety: 'RRII 414', scientificName: 'Hevea brasiliensis' },
          { variety: 'RRII 430', scientificName: 'Hevea brasiliensis' },
          { variety: 'PB 260', scientificName: 'Hevea brasiliensis' },
          { variety: 'GT 1', scientificName: 'Hevea brasiliensis' },
        ],
      },
      {
        category: 'Coconut',
        varieties: [
          { variety: 'West Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'East Coast Tall', scientificName: 'Cocos nucifera' },
          { variety: 'Chowghat Orange', scientificName: 'Cocos nucifera' },
          { variety: 'Malayan Yellow', scientificName: 'Cocos nucifera' },
          { variety: 'Kalpa Sree', scientificName: 'Cocos nucifera' },
          { variety: 'Kalpa Surya', scientificName: 'Cocos nucifera' },
          { variety: 'Kalpa Haritha', scientificName: 'Cocos nucifera' },
          { variety: 'Kalpa Jyothi', scientificName: 'Cocos nucifera' },
        ],
      },
      {
        category: 'Arecanut',
        varieties: [
          { variety: 'Mangala', scientificName: 'Areca catechu' },
          { variety: 'Sumangala', scientificName: 'Areca catechu' },
          { variety: 'Mohitnagar', scientificName: 'Areca catechu' },
          { variety: 'Sreemangala', scientificName: 'Areca catechu' },
          { variety: 'VTLAH-1', scientificName: 'Areca catechu' },
        ],
      },
      {
        category: 'Oil Palm',
        varieties: [
          { variety: 'Tenera', scientificName: 'Elaeis guineensis' },
          { variety: 'Dura', scientificName: 'Elaeis guineensis' },
          { variety: 'Pisifera', scientificName: 'Elaeis guineensis' },
        ],
      },
      {
        category: 'Betel Vine',
        varieties: [
          { variety: 'Magahi', scientificName: 'Piper betle' },
          { variety: 'Banarasi', scientificName: 'Piper betle' },
          { variety: 'Sanchi', scientificName: 'Piper betle' },
          { variety: 'Kariyele', scientificName: 'Piper betle' },
          { variety: 'Kapoori', scientificName: 'Piper betle' },
        ],
      },
      {
        category: 'Cashew',
        varieties: [
          { variety: 'Vengurla-4', scientificName: 'Anacardium occidentale' },
          { variety: 'Vengurla-7', scientificName: 'Anacardium occidentale' },
          { variety: 'Vengurla-9', scientificName: 'Anacardium occidentale' },
          { variety: 'Ullal-1', scientificName: 'Anacardium occidentale' },
          { variety: 'Ullal-3', scientificName: 'Anacardium occidentale' },
          { variety: 'Bhaskara', scientificName: 'Anacardium occidentale' },
          { variety: 'Dhana', scientificName: 'Anacardium occidentale' },
        ],
      },
      {
        category: 'Stevia',
        varieties: [
          { variety: 'SRB-123', scientificName: 'Stevia rebaudiana' },
          { variety: 'Madhuguna', scientificName: 'Stevia rebaudiana' },
        ],
      },
      {
        category: 'Chicory',
        varieties: [
          { variety: 'Local Coffee', scientificName: 'Cichorium intybus' },
          { variety: 'Indian Selection', scientificName: 'Cichorium intybus' },
        ],
      },
    ],
  },
  {
    niche: 'Medicinal & Aromatic',
    categories: [
      {
        category: 'Ashwagandha',
        varieties: [
          { variety: 'JA-20', scientificName: 'Withania somnifera' },
          { variety: 'JA-134', scientificName: 'Withania somnifera' },
          { variety: 'Poshita', scientificName: 'Withania somnifera' },
          { variety: 'WS-20', scientificName: 'Withania somnifera' },
        ],
      },
      {
        category: 'Tulsi (Holy Basil)',
        varieties: [
          { variety: 'Rama', scientificName: 'Ocimum tenuiflorum' },
          { variety: 'Krishna', scientificName: 'Ocimum tenuiflorum' },
          { variety: 'Vana', scientificName: 'Ocimum tenuiflorum' },
          { variety: 'CIM-Ayu', scientificName: 'Ocimum tenuiflorum' },
        ],
      },
      {
        category: 'Aloe Vera',
        varieties: [
          { variety: 'IC111271', scientificName: 'Aloe vera' },
          { variety: 'AL-1', scientificName: 'Aloe vera' },
          { variety: 'Local Selection', scientificName: 'Aloe vera' },
        ],
      },
      {
        category: 'Isabgol (Psyllium)',
        varieties: [
          { variety: 'GI-1', scientificName: 'Plantago ovata' },
          { variety: 'GI-2', scientificName: 'Plantago ovata' },
          { variety: 'Niharika', scientificName: 'Plantago ovata' },
        ],
      },
      {
        category: 'Senna',
        varieties: [
          { variety: 'Sona', scientificName: 'Senna alexandrina' },
          { variety: 'ALFT-2', scientificName: 'Senna alexandrina' },
        ],
      },
      {
        category: 'Safed Musli',
        varieties: [
          { variety: 'CIM-Musli', scientificName: 'Chlorophytum borivilianum' },
          { variety: 'Local Selection', scientificName: 'Chlorophytum borivilianum' },
        ],
      },
      {
        category: 'Shatavari',
        varieties: [
          { variety: 'Arka Shatavari', scientificName: 'Asparagus racemosus' },
          { variety: 'Local Selection', scientificName: 'Asparagus racemosus' },
        ],
      },
      {
        category: 'Brahmi',
        varieties: [
          { variety: 'CIM-Jagriti', scientificName: 'Bacopa monnieri' },
          { variety: 'Local', scientificName: 'Bacopa monnieri' },
        ],
      },
      {
        category: 'Kalmegh',
        varieties: [
          { variety: 'Anand Kalmegh', scientificName: 'Andrographis paniculata' },
          { variety: 'Simmeghali', scientificName: 'Andrographis paniculata' },
        ],
      },
      {
        category: 'Giloy',
        varieties: [
          { variety: 'Amrita', scientificName: 'Tinospora cordifolia' },
          { variety: 'Local Selection', scientificName: 'Tinospora cordifolia' },
        ],
      },
      {
        category: 'Gudmar',
        varieties: [
          { variety: 'GS-1', scientificName: 'Gymnema sylvestre' },
          { variety: 'Local', scientificName: 'Gymnema sylvestre' },
        ],
      },
      {
        category: 'Sarpagandha',
        varieties: [
          { variety: 'RS-1', scientificName: 'Rauvolfia serpentina' },
          { variety: 'RS-2', scientificName: 'Rauvolfia serpentina' },
        ],
      },
      {
        category: 'Coleus',
        varieties: [
          { variety: 'K8', scientificName: 'Coleus forskohlii' },
          { variety: 'K12', scientificName: 'Coleus forskohlii' },
        ],
      },
      {
        category: 'Periwinkle',
        varieties: [
          { variety: 'Nirmal', scientificName: 'Catharanthus roseus' },
          { variety: 'Dhawal', scientificName: 'Catharanthus roseus' },
        ],
      },
      {
        category: 'Neem',
        varieties: [
          { variety: 'PKM-1', scientificName: 'Azadirachta indica' },
          { variety: 'Local Provenance', scientificName: 'Azadirachta indica' },
        ],
      },
      {
        category: 'Mulethi',
        varieties: [
          { variety: 'Anand-1', scientificName: 'Glycyrrhiza glabra' },
          { variety: 'Local', scientificName: 'Glycyrrhiza glabra' },
        ],
      },
      {
        category: 'Lemongrass',
        varieties: [
          { variety: 'Krishna', scientificName: 'Cymbopogon flexuosus' },
          { variety: 'Pragati', scientificName: 'Cymbopogon flexuosus' },
          { variety: 'Cauvery', scientificName: 'Cymbopogon flexuosus' },
          { variety: 'OD-19', scientificName: 'Cymbopogon flexuosus' },
        ],
      },
      {
        category: 'Citronella',
        varieties: [
          { variety: 'Mandakini', scientificName: 'Cymbopogon winterianus' },
          { variety: 'Bio-13', scientificName: 'Cymbopogon winterianus' },
        ],
      },
      {
        category: 'Palmarosa',
        varieties: [
          { variety: 'Trishna', scientificName: 'Cymbopogon martinii' },
          { variety: 'Tripta', scientificName: 'Cymbopogon martinii' },
        ],
      },
      {
        category: 'Vetiver',
        varieties: [
          { variety: 'Sugandha', scientificName: 'Chrysopogon zizanioides' },
          { variety: 'ODV-3', scientificName: 'Chrysopogon zizanioides' },
        ],
      },
      {
        category: 'Patchouli',
        varieties: [
          { variety: 'Johore', scientificName: 'Pogostemon cablin' },
          { variety: 'Selection-1', scientificName: 'Pogostemon cablin' },
        ],
      },
      {
        category: 'Geranium',
        varieties: [
          { variety: 'Bourbon', scientificName: 'Pelargonium graveolens' },
          { variety: 'CIM-Pawan', scientificName: 'Pelargonium graveolens' },
        ],
      },
      {
        category: 'Rosemary',
        varieties: [
          { variety: 'Tuscan Blue', scientificName: 'Salvia rosmarinus' },
          { variety: 'Hill Selection', scientificName: 'Salvia rosmarinus' },
        ],
      },
      {
        category: 'Lavender',
        varieties: [
          { variety: 'Him Lavender', scientificName: 'Lavandula angustifolia' },
          { variety: 'Selection-1', scientificName: 'Lavandula angustifolia' },
        ],
      },
      {
        category: 'Peppermint',
        varieties: [
          { variety: 'Kukrail', scientificName: 'Mentha × piperita' },
          { variety: 'Tushar', scientificName: 'Mentha × piperita' },
          { variety: 'Saksham', scientificName: 'Mentha × piperita' },
        ],
      },
      {
        category: 'Spearmint',
        varieties: [
          { variety: 'Kosi', scientificName: 'Mentha spicata' },
          { variety: 'Shivalik', scientificName: 'Mentha spicata' },
        ],
      },
      {
        category: 'Japanese Mint',
        varieties: [
          { variety: 'Kosi', scientificName: 'Mentha arvensis' },
          { variety: 'Kushal', scientificName: 'Mentha arvensis' },
          { variety: 'Himalaya', scientificName: 'Mentha arvensis' },
        ],
      },
      {
        category: 'Sweet Basil',
        varieties: [
          { variety: 'CIM-Saumya', scientificName: 'Ocimum basilicum' },
          { variety: 'Local', scientificName: 'Ocimum basilicum' },
        ],
      },
      {
        category: 'Chamomile',
        varieties: [
          { variety: 'German Chamomile', scientificName: 'Matricaria chamomilla' },
          { variety: 'CIM Selection', scientificName: 'Matricaria chamomilla' },
        ],
      },
      {
        category: 'Davana',
        varieties: [
          { variety: 'OD-1', scientificName: 'Artemisia pallens' },
          { variety: 'CIMAP Selection', scientificName: 'Artemisia pallens' },
        ],
      },
      {
        category: 'Eucalyptus',
        varieties: [
          { variety: 'Mysore Gum', scientificName: 'Eucalyptus globulus' },
          { variety: 'Selection-7', scientificName: 'Eucalyptus globulus' },
        ],
      },
    ],
  },
  {
    niche: 'Floriculture',
    categories: [
      {
        category: 'Rose',
        varieties: [
          { variety: 'Hybrid Tea', scientificName: 'Rosa spp.' },
          { variety: 'Floribunda', scientificName: 'Rosa spp.' },
          { variety: 'Pusa Ajay', scientificName: 'Rosa spp.' },
          { variety: 'Arka Swadesh', scientificName: 'Rosa spp.' },
        ],
      },
      {
        category: 'Marigold',
        varieties: [
          { variety: 'Pusa Narangi Gainda', scientificName: 'Tagetes spp.' },
          { variety: 'Pusa Basanti Gainda', scientificName: 'Tagetes spp.' },
          { variety: 'African', scientificName: 'Tagetes spp.' },
          { variety: 'French', scientificName: 'Tagetes spp.' },
        ],
      },
      {
        category: 'Jasmine',
        varieties: [
          { variety: 'CO-1', scientificName: 'Jasminum spp.' },
          { variety: 'CO-2', scientificName: 'Jasminum spp.' },
          { variety: 'Mogra', scientificName: 'Jasminum spp.' },
          { variety: 'Jathi Malli', scientificName: 'Jasminum spp.' },
        ],
      },
      {
        category: 'Chrysanthemum',
        varieties: [
          { variety: 'Pusa Kesari', scientificName: 'Chrysanthemum morifolium' },
          { variety: 'Pusa Anmol', scientificName: 'Chrysanthemum morifolium' },
          { variety: 'White Star', scientificName: 'Chrysanthemum morifolium' },
        ],
      },
      {
        category: 'Tuberose',
        varieties: [
          { variety: 'Prajwal', scientificName: 'Agave amica' },
          { variety: 'Shringar', scientificName: 'Agave amica' },
          { variety: 'Suvasini', scientificName: 'Agave amica' },
          { variety: 'Vaibhav', scientificName: 'Agave amica' },
        ],
      },
      {
        category: 'Gladiolus',
        varieties: [
          { variety: 'White Prosperity', scientificName: 'Gladiolus grandiflorus' },
          { variety: 'American Beauty', scientificName: 'Gladiolus grandiflorus' },
          { variety: 'Candyman', scientificName: 'Gladiolus grandiflorus' },
        ],
      },
      {
        category: 'Gerbera',
        varieties: [
          { variety: 'Stanza', scientificName: 'Gerbera jamesonii' },
          { variety: 'Rosalin', scientificName: 'Gerbera jamesonii' },
          { variety: 'Sangria', scientificName: 'Gerbera jamesonii' },
        ],
      },
      {
        category: 'Orchid',
        varieties: [
          { variety: 'Dendrobium', scientificName: 'Orchidaceae' },
          { variety: 'Phalaenopsis', scientificName: 'Orchidaceae' },
          { variety: 'Cattleya', scientificName: 'Orchidaceae' },
        ],
      },
      {
        category: 'Lily',
        varieties: [
          { variety: 'Asiatic', scientificName: 'Lilium spp.' },
          { variety: 'Oriental', scientificName: 'Lilium spp.' },
        ],
      },
      {
        category: 'Carnation',
        varieties: [
          { variety: 'Standard', scientificName: 'Dianthus caryophyllus' },
          { variety: 'Spray', scientificName: 'Dianthus caryophyllus' },
        ],
      },
    ],
  },
  {
    niche: 'Fodder & Others',
    categories: [
      {
        category: 'Berseem',
        varieties: [
          { variety: 'Mescavi', scientificName: 'Trifolium alexandrinum' },
          { variety: 'Wardan', scientificName: 'Trifolium alexandrinum' },
          { variety: 'BL-10', scientificName: 'Trifolium alexandrinum' },
        ],
      },
      {
        category: 'Lucerne',
        varieties: [
          { variety: 'Anand-2', scientificName: 'Medicago sativa' },
          { variety: 'RL-88', scientificName: 'Medicago sativa' },
        ],
      },
      {
        category: 'Napier Grass',
        varieties: [
          { variety: 'CO-3', scientificName: 'Cenchrus purpureus' },
          { variety: 'CO-4', scientificName: 'Cenchrus purpureus' },
          { variety: 'CO-5', scientificName: 'Cenchrus purpureus' },
        ],
      },
      {
        category: 'Guinea Grass',
        varieties: [
          { variety: 'Hamil', scientificName: 'Megathyrsus maximus' },
          { variety: 'PGG-1', scientificName: 'Megathyrsus maximus' },
        ],
      },
      {
        category: 'Fodder Sorghum',
        varieties: [
          { variety: 'HC-136', scientificName: 'Sorghum bicolor' },
          { variety: 'CSV-21F', scientificName: 'Sorghum bicolor' },
        ],
      },
      {
        category: 'Fodder Maize',
        varieties: [
          { variety: 'African Tall', scientificName: 'Zea mays' },
          { variety: 'J-1006', scientificName: 'Zea mays' },
        ],
      },
      {
        category: 'Fodder Cowpea',
        varieties: [
          { variety: 'Bundel Lobia-1', scientificName: 'Vigna unguiculata' },
          { variety: 'UPC-5286', scientificName: 'Vigna unguiculata' },
        ],
      },
      {
        category: 'Oat',
        varieties: [
          { variety: 'Kent', scientificName: 'Avena sativa' },
          { variety: 'JHO-822', scientificName: 'Avena sativa' },
        ],
      },
      {
        category: 'Green Manure',
        varieties: [
          { variety: 'Dhaincha', scientificName: 'Sesbania aculeata' },
          { variety: 'Sesbania', scientificName: 'Sesbania rostrata' },
          { variety: 'Sunnhemp', scientificName: 'Crotalaria juncea' },
          { variety: 'Pillipesara (Rice Bean)', scientificName: 'Vigna umbellata' },
        ],
      },
      {
        category: 'Bamboo',
        varieties: [
          { variety: 'Bambusa bamboos', scientificName: 'Bambusa spp.' },
          { variety: 'Dendrocalamus strictus', scientificName: 'Bambusa spp.' },
          { variety: 'Bambusa balcooa', scientificName: 'Bambusa spp.' },
        ],
      },
      {
        category: 'Agroforestry',
        varieties: [
          { variety: 'Subabul (K-636)', scientificName: 'Leucaena leucocephala' },
          { variety: 'Melia (Improved Clone)', scientificName: 'Melia dubia' },
          { variety: 'Pongamia (PKM-1)', scientificName: 'Millettia pinnata' },
        ],
      },
      {
        category: 'Mushrooms',
        varieties: [
          { variety: 'Button Mushroom (S-11)', scientificName: 'Agaricus bisporus' },
          { variety: 'Button Mushroom (Horst U3)', scientificName: 'Agaricus bisporus' },
          { variety: 'Oyster Mushroom (Florida)', scientificName: 'Pleurotus ostreatus' },
          { variety: 'Oyster Mushroom (HK-35)', scientificName: 'Pleurotus ostreatus' },
          { variety: 'Milky Mushroom (APK-2)', scientificName: 'Calocybe indica' },
          { variety: 'Paddy Straw Mushroom (Vv-11)', scientificName: 'Volvariella volvacea' },
          { variety: 'Shiitake (Commercial Strain)', scientificName: 'Lentinula edodes' },
        ],
      },
      {
        category: 'Dye Crops',
        varieties: [
          { variety: 'Annatto (Local)', scientificName: 'Bixa orellana' },
          { variety: 'Madder (Local)', scientificName: 'Rubia cordifolia' },
        ],
      },
      {
        category: 'Biofuel',
        varieties: [
          { variety: 'Jatropha (DOR Selection)', scientificName: 'Jatropha curcas' },
          { variety: 'Sweet Sorghum (CSV-19SS)', scientificName: 'Sorghum bicolor' },
        ],
      },
      {
        category: 'Aquatic Crops',
        varieties: [
          { variety: 'Azolla (AAI-1)', scientificName: 'Azolla pinnata' },
          { variety: 'Spirulina (Commercial Culture)', scientificName: 'Arthrospira platensis' },
          { variety: 'Duckweed (Local)', scientificName: 'Lemna minor' },
        ],
      },
    ],
  },
];

export interface FlatCrop {
  niche: string;
  category: string;
  variety: string;
  scientificName: string;
}

// Flattened lookup used for search-as-you-type across the whole dataset.
export const FLAT_CROPS: FlatCrop[] = CROP_DATA.flatMap((n) =>
  n.categories.flatMap((c) =>
    c.varieties.map((v) => ({
      niche: n.niche,
      category: c.category,
      variety: v.variety,
      scientificName: v.scientificName,
    }))
  )
);

export function searchCrops(query: string): FlatCrop[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return FLAT_CROPS.filter(
    (c) =>
      c.category.toLowerCase().includes(q) ||
      c.variety.toLowerCase().includes(q) ||
      c.niche.toLowerCase().includes(q)
  ).slice(0, 30);
}

export function getCategoriesForNiche(niche: string): CropCategory[] {
  return CROP_DATA.find((n) => n.niche === niche)?.categories || [];
}
