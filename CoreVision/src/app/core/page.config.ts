export const SITES_BASE_URL = 'https://static-sites-4zj2.onrender.com';

export interface PageEntry {
  slug: string;
  url: string;
  liveUrl?: string;
  file?: string;
  image?: string;
  location?: string;
  title: string;
  name: string;
  description: string;
  category: string;
  accent: string;
}

export const PAGES: PageEntry[] = [
  {
    slug: 'tabea-foods',
    url: `${SITES_BASE_URL}/tabea-foods`,
    file: 'tabea-foods.html',
    image: 'assets/tabeafoods.jpg',
    location: 'Srinagar',
    title: 'Tabea Foods – Authentic Homemade Anchaar, Srinagar',
    name: 'Tabea Foods',
    description: 'Homemade achaar (pickle) brand with products, reels, gallery and Instagram ordering.',
    category: 'Food Brand',
    accent: '#46561F'
  },
  {
    slug: 'valley-care',
    url: `${SITES_BASE_URL}/valley-care`,
    liveUrl: 'https://www.valleycarecentre.com/',
    file: 'valley-care.html',
    image: 'assets/valleycare.jpg',
    location: 'Srinagar',
    title: 'Valley Care Centre – Chiropractic, Hijama & Alternative Therapy, Srinagar',
    name: 'Valley Care Centre',
    description: 'Chiropractic, hijama, acupuncture and massage clinic with Instagram booking.',
    category: 'Healthcare',
    accent: '#0E5A63'
  },
  {
    slug: 'scholars-library',
    url: `${SITES_BASE_URL}/scholars-library`,
    file: 'scholars-library.html',
    image: 'assets/scholarslibrary.png',
    location: 'Bijbehara',
    title: 'The Scholar’s Library – 24-Hour Study Space & Reading Room, Bijbehara',
    name: "The Scholar's Library",
    description: '24x7 study space and reading room with 80+ cabins, WiFi, lockers, canteen and printing.',
    category: 'Education',
    accent: '#2A2F7A'
  },
  {
    slug: 'mir-medicate',
    url: `${SITES_BASE_URL}/mir-medicate`,
    file: 'mir-medicate.html',
    image: 'assets/mirmedicate.png',
    location: 'Arwani, Anantnag',
    title: 'Mir Medical Store (Mir Medicate) – Pharmacy & Healthcare, Arwani, Anantnag',
    name: 'Mir Medicate',
    description: 'Established pharmacy near Arwani Bridge, offering essential medicines and general physician consultation.',
    category: 'Healthcare',
    accent: '#287A68'
  },
  {
    slug: 'flocx-fashion',
    url: `${SITES_BASE_URL}/flocx-fashion`,
    file: 'flocx-fashion.html',
    image: 'assets/flocxfashion.png',
    location: 'Bijbehara',
    title: 'FLOCX FASHION – Trendy Kids Wear, Boys & Girls Collection, Bijbehara',
    name: 'FLOCX FASHION',
    description: 'Premium trendy kids wear for boys and girls, featuring the latest designs in Bijbehara.',
    category: 'Fashion',
    accent: '#B76E79'
  },
  {
    slug: 'wah-kabab',
    url: `${SITES_BASE_URL}/wah-kabab`,
    file: 'wah-kabab.html',
    image: 'assets/wahkabab.png',
    location: 'Lal Chowk, Srinagar',
    title: 'Wah Kabab – Authentic Mughlai in Lal Chowk, Srinagar',
    name: 'Wah Kabab',
    description: 'Restaurant website with menu, videos, gallery, reviews and table booking.',
    category: 'Restaurant',
    accent: '#B3321F'
  },
  {
    slug: 'khandar',
    url: `${SITES_BASE_URL}/khandar`,
    file: 'khandar.html',
    image: 'assets/khandar.png',
    title: 'KHANDAR – Matrimony where interests are proven',
    name: 'KHANDAR',
    description: 'Matrimonial platform where profiles are backed by short interest videos.',
    category: 'Matrimony',
    accent: '#5C7068'
  },
  {
    slug: 'aakash-unani',
    url: `${SITES_BASE_URL}/aakash-unani`,
    file: 'aakash-unani.html',
    image: 'assets/aakashunani.png',
    location: 'Vailoo, Kokernag',
    title: 'Aakash Unani & Ayurvedic — Vailoo, Kokernag',
    name: 'Aakash Unani & Ayurvedic',
    description: 'Clinic website with treatments, doctor profile, online consultation and WhatsApp booking.',
    category: 'Healthcare',
    accent: '#C4A04F'
  },
  {
    slug: 'developer',
    url: `${SITES_BASE_URL}/developer`,
    liveUrl: 'https://zahidfarooq.netlify.app/',
    file: 'developer.html',
    image: 'assets/developer.png',
    location: 'Srinagar',
    title: 'Zahid Farooq Dar – Backend Developer, Core Vision Software Development',
    name: 'Zahid Farooq Dar',
    description: 'Developer profile and contact details.',
    category: 'Profile',
    accent: '#4FD1C5'
  },
  {
    slug: 'moneesa',
    url: `${SITES_BASE_URL}/moneesa`,
    file: 'moneesa.html',
    image: 'assets/moneesa.png',
    title: 'Moneesa Ashraf – .NET Developer',
    name: 'Moneesa Ashraf',
    description: 'Developer portfolio: skills, experience and contact details.',
    category: 'Portfolio',
    accent: '#5B3FD6'
  }
];

export const SHOWCASE_PAGES: PageEntry[] = PAGES.filter(
  p => p.category !== 'Profile' && p.category !== 'Portfolio'
);

export const LIVE_PRODUCTS: PageEntry[] = [
  {
    slug: 'neardrop',
    url: 'https://neardropservice.onrender.com/',
    liveUrl: 'https://neardropservice.onrender.com/',
    title: 'NearDrop – Phone to Phone & Laptop File Transfer (Free P2P Web App)',
    name: 'NearDrop',
    description: 'Free encrypted browser-to-browser file transfer (up to 100 MB) and direct chat over WebRTC.',
    category: 'Product',
    accent: '#38A6F5'
  }
];