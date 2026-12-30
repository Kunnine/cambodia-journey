const destinations = [
  {
    id: "siem-reap",
    name: "Siem Reap",
    nameKm: "សៀមរាប",
    category: "HISTORY & CULTURE",
    categoryKm: "ប្រវត្តិសាស្ត្រ និងវប្បធម៌",
    description:
      "Discover the magnificent Angkor temples and ancient Khmer civilization.",
    descriptionKm: "ស្វែងយល់ពីប្រាសាទអង្គរដ៏អស្ចារ្យ និងអរិយធម៌ខ្មែរបុរាណ។",
    image: "/public/images/Siem-Reap.jpg",
    introduction:
      "Siem Reap is the gateway to the magnificent Angkor Archaeological Park, home to the world-famous Angkor Wat temple. Discover ancient Khmer architecture, traditional markets, and the unique charm of Cambodian culture.",
    introductionKm:
      "ខេត្តសៀមរាបជាច្រកចូលទៅកាន់តំបន់អង្គរ ដែលជាទីតាំងនៃប្រាសាទអង្គរវត្តដ៏ល្បីល្បាញ។ ស្វែងយល់ពីស្ថាបត្យកម្មខ្មែរ ផ្សារប្រពៃណី និងវប្បធម៌ដ៏ទាក់ទាញ។",
    bestTime: "November – March",
    bestTimeKm: "ខែវិច្ឆិកា ដល់ ខែមីនា",
    attractions: [
      {
        name: "Angkor Wat",
        nameKm: "ប្រាសាទអង្គរវត្ត",
        description:
          "Cambodia's iconic temple and a masterpiece of Khmer architecture.",
        descriptionKm: "ប្រាសាទដ៏ល្បីល្បាញ និងជាស្នាដៃស្ថាបត្យកម្មខ្មែរ។",
      },
      {
        name: "Bayon Temple",
        nameKm: "ប្រាសាទបាយ័ន",
        description: "Famous for its enormous stone faces.",
        descriptionKm: "ល្បីល្បាញដោយសារមុខព្រហ្មថ្មដ៏ធំ។",
      },
      {
        name: "Ta Prohm",
        nameKm: "ប្រាសាទតាព្រហ្ម",
        description: "A remarkable temple surrounded by enormous tree roots.",
        descriptionKm: "ប្រាសាទដ៏អស្ចារ្យដែលព័ទ្ធជុំវិញដោយឫសឈើធំៗ។",
      },
    ],
    tips: [
      "Visit Angkor Wat early in the morning.",
      "Wear comfortable walking shoes.",
      "Bring water and sun protection.",
    ],
    tipsKm: [
      "ទៅទស្សនាប្រាសាទអង្គរវត្តនៅពេលព្រឹកព្រលឹម។",
      "ពាក់ស្បែកជើងដែលស្រួលដើរ។",
      "យកទឹក និងឧបករណ៍ការពារកម្ដៅថ្ងៃ។",
    ],
  },
  {
    id: "phnom-penh",
    name: "Phnom Penh",
    nameKm: "ភ្នំពេញ",
    category: "CITY & CULTURE",
    categoryKm: "ទីក្រុង និងវប្បធម៌",
    description:
      "Experience the vibrant capital, royal architecture, and local life.",
    descriptionKm:
      "ស្វែងយល់ពីរាជធានីដ៏រស់រវើក ស្ថាបត្យកម្មរាជវាំង និងជីវភាពក្នុងតំបន់។",
    image: "/public/images/phnom-penh.jpg",
    introduction:
      "Phnom Penh is Cambodia's lively capital, where historic landmarks meet modern city life. Explore the Royal Palace, discover the National Museum, and enjoy the atmosphere along the Mekong River.",
    introductionKm:
      "ភ្នំពេញជារាជធានីដ៏រស់រវើករបស់កម្ពុជា ដែលប្រមូលផ្តុំរវាងប្រវត្តិសាស្ត្រ និងជីវភាពទីក្រុងទំនើប។ ស្វែងយល់ពីព្រះបរមរាជវាំង សារមន្ទីរជាតិ និងទេសភាពតាមដងទន្លេមេគង្គ។",
    bestTime: "November – February",
    bestTimeKm: "ខែវិច្ឆិកា ដល់ ខែកុម្ភៈ",
    attractions: [
      {
        name: "Royal Palace",
        nameKm: "ព្រះបរមរាជវាំង",
        description:
          "A beautiful royal complex featuring traditional Khmer architecture.",
        descriptionKm: "បរិវេណព្រះរាជវាំងដ៏ស្រស់ស្អាតជាមួយស្ថាបត្យកម្មខ្មែរ។",
      },
      {
        name: "National Museum",
        nameKm: "សារមន្ទីរជាតិ",
        description:
          "Explore Cambodia's history and traditional art collections.",
        descriptionKm: "ស្វែងយល់ពីប្រវត្តិសាស្ត្រ និងសិល្បៈប្រពៃណីខ្មែរ។",
      },
      {
        name: "Wat Phnom",
        nameKm: "វត្តភ្នំ",
        description:
          "A historic Buddhist temple located in the heart of the capital.",
        descriptionKm: "វត្តពុទ្ធសាសនាបុរាណស្ថិតនៅកណ្តាលរាជធានី។",
      },
    ],
    tips: [
      "Visit the Royal Palace in the morning.",
      "Dress respectfully when visiting temples.",
      "Try local food at traditional markets.",
    ],
    tipsKm: [
      "ទៅទស្សនាព្រះបរមរាជវាំងនៅពេលព្រឹក។",
      "ស្លៀកពាក់ឱ្យបានសមរម្យនៅពេលចូលវត្ត។",
      "សាកល្បងម្ហូបក្នុងផ្សារប្រពៃណី។",
    ],
  },
  {
    id: "kampot",
    name: "Kampot",
    nameKm: "កំពត",
    category: "NATURE & RELAXATION",
    categoryKm: "ធម្មជាតិ និងការសម្រាក",
    description:
      "Enjoy peaceful riverside views, green landscapes, and local charm.",
    descriptionKm:
      "រីករាយជាមួយទេសភាពមាត់ទន្លេ ធម្មជាតិបៃតង និងភាពទាក់ទាញក្នុងតំបន់។",
    image: "/public/images/kampot.jpg",
    introduction:
      "Kampot is a peaceful riverside town known for its beautiful countryside, pepper plantations, and relaxed atmosphere. It is a wonderful place to enjoy nature and explore the nearby Bokor mountains.",
    introductionKm:
      "កំពតជាទីក្រុងមាត់ទន្លេដ៏ស្ងប់ស្ងាត់ ដែលល្បីល្បាញដោយសារទេសភាពជនបទ ចម្ការម្រេច និងបរិយាកាសសម្រាកលំហែកាយ។",
    bestTime: "November – April",
    bestTimeKm: "ខែវិច្ឆិកា ដល់ ខែមេសា",
    attractions: [
      {
        name: "Bokor National Park",
        nameKm: "ឧទ្យានជាតិបូកគោ",
        description:
          "Explore mountain scenery, forests, and historic buildings.",
        descriptionKm: "ស្វែងយល់ពីទេសភាពភ្នំ ព្រៃឈើ និងអគារប្រវត្តិសាស្ត្រ។",
      },
      {
        name: "Kampot River",
        nameKm: "ទន្លេកំពត",
        description: "Enjoy beautiful riverside views and relaxing activities.",
        descriptionKm: "រីករាយជាមួយទេសភាពមាត់ទន្លេ និងសកម្មភាពសម្រាកលំហែកាយ។",
      },
      {
        name: "Kampot Pepper Farms",
        nameKm: "ចម្ការម្រេចកំពត",
        description: "Discover the famous pepper grown in the Kampot region.",
        descriptionKm: "ស្វែងយល់ពីម្រេចដ៏ល្បីល្បាញដែលដាំនៅខេត្តកំពត។",
      },
    ],
    tips: [
      "Explore the countryside by bicycle or motorbike.",
      "Try locally grown Kampot pepper.",
      "Bring a light jacket for cooler mountain weather.",
    ],
    tipsKm: [
      "ស្វែងយល់ពីជនបទដោយកង់ ឬម៉ូតូ។",
      "សាកល្បងម្រេចកំពតក្នុងតំបន់។",
      "យកអាវក្រៅស្រាលសម្រាប់អាកាសធាតុត្រជាក់លើភ្នំ។",
    ],
  },
  {
    id: "PrePreah-Sihanouk-Province",
    name: "Preah Sihanouk Province",
    nameKm: "ខេត្តព្រះសីហនុ",
    category: "BEACH & ISLAND",
    categoryKm: "ឆ្នេរ និងកោះ",
    description:
      "Escape to tropical beaches, turquoise water, and island adventures.",
    descriptionKm: "សម្រាកលំហែកាយនៅឆ្នេរខ្សាច់ស និងទឹកសមុទ្រខៀវស្រងាត់។",
    image:
      "/public/images/PSHN.jpg",
    introduction:
      "Koh Rong is a tropical island destination famous for its white sandy beaches, clear blue water, and relaxed island atmosphere. Visitors can enjoy beach activities, explore nature, and experience beautiful sunsets.",
    introductionKm:
      "កោះរ៉ុងជាគោលដៅទេសចរណ៍កោះត្រូពិច ដែលល្បីល្បាញដោយសារឆ្នេរខ្សាច់ស ទឹកសមុទ្រថ្លា និងបរិយាកាសសម្រាកលំហែកាយ។",
    bestTime: "November – April",
    bestTimeKm: "ខែវិច្ឆិកា ដល់ ខែមេសា",
    attractions: [
      {
        name: "Long Set Beach",
        nameKm: "ឆ្នេរឡុងសិត",
        description: "Enjoy a beautiful beach with soft white sand.",
        descriptionKm: "រីករាយជាមួយឆ្នេរដ៏ស្រស់ស្អាត និងខ្សាច់សទន់។",
      },
      {
        name: "Sok San Beach",
        nameKm: "ឆ្នេរសុខសាន្ត",
        description: "Discover a peaceful beach with clear tropical water.",
        descriptionKm: "ស្វែងយល់ពីឆ្នេរស្ងប់ស្ងាត់ និងទឹកសមុទ្រថ្លា។",
      },
      {
        name: "Island Snorkeling",
        nameKm: "ការមុជទឹកមើលផ្កាថ្ម",
        description: "Explore marine life and underwater scenery.",
        descriptionKm: "ស្វែងយល់ពីជីវិតសត្វសមុទ្រ និងទេសភាពក្រោមទឹក។",
      },
    ],
    tips: [
      "Check ferry schedules before traveling.",
      "Bring sunscreen and beach essentials.",
      "Keep the beaches clean and protect marine life.",
    ],
    tipsKm: [
      "ពិនិត្យម៉ោងចេញដំណើររបស់សាឡាងមុនពេលធ្វើដំណើរ។",
      "យកឡេការពារកម្តៅថ្ងៃ និងសម្ភារៈឆ្នេរ។",
      "រក្សាអនាម័យឆ្នេរ និងការពារជីវិតសត្វសមុទ្រ។",
    ],
  },
];

export default destinations;
