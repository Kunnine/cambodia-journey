const articles = [
  {
    id: "exploring-angkor-wat",
    title: "Exploring Angkor Wat: A Journey Through History",
    titleKm: "ស្វែងយល់ពីអង្គរវត្ត៖ ដំណើរឆ្លងកាត់ប្រវត្តិសាស្ត្រ",
    category: "Travel Guide",
    categoryKm: "មគ្គុទ្ទេសក៍ទេសចរណ៍",
    date: "December 10, 2026",
    dateKm: "១០ ធ្នូ ២០២៦",
    readTime: "5 min read",
    readTimeKm: "អាន ៥ នាទី",
    excerpt:
      "Discover the beauty of Angkor Wat, one of the world's most remarkable temple complexes, and learn how to plan your visit.",
    excerptKm:
      "ស្វែងយល់ពីសម្រស់អង្គរវត្ត ដែលជាប្រាសាទដ៏អស្ចារ្យមួយក្នុងពិភពលោក និងរបៀបរៀបចំដំណើរកម្សាន្តរបស់អ្នក។",
    image:
      "/public/images/Ankorwat.jpg",
  },
  {
    id: "cambodian-food-guide",
    title: "A Taste of Cambodia: Traditional Khmer Food",
    titleKm: "រសជាតិកម្ពុជា៖ ម្ហូបខ្មែរប្រពៃណី",
    category: "Food",
    categoryKm: "ម្ហូបអាហារ",
    date: "December 8, 2026",
    dateKm: "៨ ធ្នូ ២០២៦",
    readTime: "4 min read",
    readTimeKm: "អាន ៤ នាទី",
    excerpt:
      "From fish amok to beef lok lak, explore the delicious dishes that make Cambodian cuisine special.",
    excerptKm:
      "ពីអាម៉ុកត្រីរហូតដល់ឡុកឡាក់សាច់គោ ស្វែងយល់ពីម្ហូបឆ្ងាញ់ៗដែលធ្វើឱ្យម្ហូបខ្មែរមានលក្ខណៈពិសេស។",
    image:
      "/public/images/Traditional-Cambodian-Dishes-To-Eat-Amok.jpg",
  },
  {
    id: "life-on-tonle-sap",
    title: "Life on Tonle Sap: Discover Floating Villages",
    titleKm: "ជីវិតនៅបឹងទន្លេសាប៖ ស្វែងយល់ពីភូមិបណ្តែតទឹក",
    category: "Nature",
    categoryKm: "ធម្មជាតិ",
    date: "December 5, 2026",
    dateKm: "៥ ធ្នូ ២០២៦",
    readTime: "6 min read",
    readTimeKm: "អាន ៦ នាទី",
    excerpt:
      "Experience the unique lifestyle of communities living around Southeast Asia's largest freshwater lake.",
    excerptKm:
      "ស្វែងយល់ពីរបៀបរស់នៅដ៏ពិសេសរបស់សហគមន៍ដែលរស់នៅជុំវិញបឹងទឹកសាបដ៏ធំបំផុតនៅអាស៊ីអាគ្នេយ៍។",
    image:
      "/public/images/Tonle-Sap.jpg",
  },
  {
    id: "khmer-culture-traditions",
    title: "Khmer Culture and Traditions You Should Know",
    titleKm: "វប្បធម៌ និងប្រពៃណីខ្មែរដែលអ្នកគួរដឹង",
    category: "Culture",
    categoryKm: "វប្បធម៌",
    date: "December 2, 2026",
    dateKm: "២ ធ្នូ ២០២៦",
    readTime: "7 min read",
    readTimeKm: "អាន ៧ នាទី",
    excerpt:
      "Learn about Cambodian customs, traditional celebrations, and the cultural values of the Khmer people.",
    excerptKm:
      "ស្វែងយល់អំពីទំនៀមទម្លាប់ ពិធីបុណ្យប្រពៃណី និងតម្លៃវប្បធម៌របស់ប្រជាជនខ្មែរ។",
    image:
      "/public/images/king.jpg",
  },
  {
    id: "kampot-travel-guide",
    title: "Kampot: A Peaceful Escape by the River",
    titleKm: "កំពត៖ ដំណើរកម្សាន្តដ៏ស្ងប់ស្ងាត់ក្បែរមាត់ទន្លេ",
    category: "Travel Guide",
    categoryKm: "មគ្គុទ្ទេសក៍ទេសចរណ៍",
    date: "November 28, 2026",
    dateKm: "២៨ វិច្ឆិកា ២០២៦",
    readTime: "5 min read",
    readTimeKm: "អាន ៥ នាទី",
    excerpt:
      "Explore Kampot's riverside atmosphere, beautiful countryside, local pepper farms, and nearby attractions.",
    excerptKm:
      "ស្វែងយល់ពីបរិយាកាសមាត់ទន្លេ ទេសភាពជនបទ កសិដ្ឋានម្រេច និងតំបន់ទេសចរណ៍ជុំវិញក្រុងកំពត។",
    image:
      "/public/images/kampot-home.jpg",
  },
  {
    id: "koh-rong-island",
    title: "Koh Rong: Discover Cambodia's Tropical Island",
    titleKm: "កោះរ៉ុង៖ ស្វែងយល់ពីកោះត្រូពិចរបស់កម្ពុជា",
    category: "Nature",
    categoryKm: "ធម្មជាតិ",
    date: "November 24, 2026",
    dateKm: "២៤ វិច្ឆិកា ២០២៦",
    readTime: "4 min read",
    readTimeKm: "អាន ៤ នាទី",
    excerpt:
      "Discover white sandy beaches, clear turquoise water, and relaxing island experiences in Koh Rong.",
    excerptKm:
      "ស្វែងយល់ពីឆ្នេរខ្សាច់សក្បុស ទឹកសមុទ្រថ្លាខៀវ និងបទពិសោធន៍សម្រាកលំហែកាយនៅកោះរ៉ុង។",
    image:
      "/public/images/koh-rong.jpg",
  },
];

export default articles;
