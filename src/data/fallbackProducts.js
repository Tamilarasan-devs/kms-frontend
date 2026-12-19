import ssPulverizerImg from '../assets/catalogue/ss-pulverizer.jpg';
import doubleStageImg from '../assets/catalogue/double-stage-pulverizer.jpg';
import tiltingWetGrinderImg from '../assets/catalogue/tilting-wet-grinder.jpg';
import instantWetGrinderImg from '../assets/catalogue/instant-wet-grinder.jpg';
import conventionalWetGrinderImg from '../assets/catalogue/conventional-wet-grinder.jpg';
import gravyMachineImg from '../assets/catalogue/gravy-machine.jpg';
import vegCuttingImg from '../assets/catalogue/vegetable-cutting-machine.jpg';
import choppingMachineImg from '../assets/catalogue/chopping-machine.jpg';
import potatoPeelerImg from '../assets/catalogue/potato-onion-peeler.jpg';
import oilDryerImg from '../assets/catalogue/oil-dryer.jpg';

export const fallbackProducts = [
  {
    _id: 'fallback-ss-pulverizer',
    productName: 'S.S Pulverizer',
    category: 'Agro Food Processing Machineries',
    subcategory: 'Pulverizers',
    modelNumber: 'KMS-SSP',
    image: { url: ssPulverizerImg },
    shortDescription:
      'High-speed stainless steel pulverizer designed for fast, hygienic grinding with compact 2 sq.ft floor space and zero pulley or belt maintenance.',
    availableModels: '1 HP (Single Phase) to 15 HP',
    features: [
      'Fast Grinding',
      'Time Saving',
      'Smaller Floor Space (2 sq. Feet)',
      'Easy to move, No Stone',
      'No Pulley & No Belt',
    ],
    specifications: [
      { key: 'Power Range', value: '1 HP (Single Phase) to 15 HP' },
      { key: 'Body Material', value: 'Food-Grade Stainless Steel' },
      { key: 'Drive Mechanism', value: 'Direct Motor (No Pulley / No Belt)' },
      { key: 'Footprint', value: '2 sq. Feet' },
    ],
    industriesUsedIn:
      'Millet Value Added Products, Spices, Cattle Feed, Herbs, Cosmetics, Bio Farms, Incense, Health Mix, Food Grains, Bakery.',
  },
  {
    _id: 'fallback-double-stage-pulverizer',
    productName: 'Double Stage Grinding Pulverizer Heavy Duty',
    category: 'Agro Food Processing Machineries',
    subcategory: 'Pulverizers',
    modelNumber: 'KMS-DSP-HD',
    image: { url: doubleStageImg },
    shortDescription:
      'Heavy-duty double stage pulverizer engineered for non-stop continuous industrial grinding of spices, grains, and commercial mill output.',
    availableModels: '7.5 HP to 40 HP',
    features: [
      'Highly Durable Heavy-Duty Frame',
      'Non-Stop Continuous Grinding Process',
      'Double Stage Fine Grinding Chamber',
      'High Production Throughput',
    ],
    specifications: [
      { key: 'Motor Power', value: '7.5 HP to 40 HP' },
      { key: 'Operation', value: 'Continuous Duty' },
      { key: 'Construction', value: 'Heavy-Duty Cast & Steel Frame' },
    ],
    industriesUsedIn: 'Flour Mill, Spices Mill, Bio Farms, Cattle Feed.',
  },
  {
    _id: 'fallback-tilting-wet-grinder',
    productName: 'Tilting Wet Grinder',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Wet Grinders',
    modelNumber: 'KMS-TWG',
    image: { url: tiltingWetGrinderImg },
    shortDescription:
      'Commercial stainless steel tilting wet grinder built for hotels, restaurants, and catering kitchens with effortless drum tilting.',
    availableModels: '5, 7, 10, 15, 20, 30 Ltr',
    features: [
      'Easy Drum Tilting Mechanism',
      'Food-Grade Stainless Steel Drum',
      'Heavy-Duty Commercial Motor',
      'Uniform Batter Grinding',
    ],
    specifications: [
      { key: 'Available Capacities', value: '5, 7, 10, 15, 20, 30 Litres' },
      { key: 'Drum Material', value: 'Stainless Steel' },
      { key: 'Application', value: 'Idli / Dosa Batter & Pastes' },
    ],
    industriesUsedIn: 'Hotels, Restaurants, Catering Services, Hostels, Canteens.',
  },
  {
    _id: 'fallback-instant-wet-grinder',
    productName: 'Instant Wet Grinder',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Wet Grinders',
    modelNumber: 'KMS-IWG',
    image: { url: instantWetGrinderImg },
    shortDescription:
      'Continuous-feed instant wet grinder for high-volume commercial kitchens requiring fast batter and masala preparation.',
    availableModels: 'Commercial Continuous Feed',
    features: [
      'Continuous Instant Grinding',
      'Stainless Steel Hopper & Body',
      'High Hourly Output',
      'Low Maintenance Design',
    ],
    specifications: [
      { key: 'Feed Type', value: 'Top Hopper Continuous Feed' },
      { key: 'Body Material', value: 'Stainless Steel' },
    ],
    industriesUsedIn: 'Large Catering Units, Cloud Kitchens, Food Courts, Temples.',
  },
  {
    _id: 'fallback-conventional-wet-grinder',
    productName: 'Conventional Wet Grinder',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Wet Grinders',
    modelNumber: 'KMS-CWG',
    image: { url: conventionalWetGrinderImg },
    shortDescription:
      'Classic table-top and floor-standing conventional wet grinder engineered for traditional stone grinding texture and durability.',
    availableModels: '2, 3, 5, 7, 10, 15 Ltr',
    features: [
      'Traditional Stone Grinding',
      'Stainless Steel Drum',
      'Compact Footprint',
      'Quiet & Reliable Operation',
    ],
    specifications: [
      { key: 'Available Capacities', value: '2, 3, 5, 7, 10, 15 Litres' },
      { key: 'Drum Material', value: 'Stainless Steel' },
    ],
    industriesUsedIn: 'Hotels, Bakeries, Small & Medium Restaurants, Mess Kitchens.',
  },
  {
    _id: 'fallback-gravy-machine',
    productName: 'Gravy Machine',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Cutting & Gravy',
    modelNumber: 'KMS-GM',
    image: { url: gravyMachineImg },
    shortDescription:
      'Heavy-duty stainless steel commercial gravy machine for smooth, fast preparation of tomato, onion, and masala gravies.',
    availableModels: '1.5, 2, 3, 5 HP',
    features: [
      'Fine Smooth Gravy Texture',
      'Easy-Open Cleaning Chamber',
      'Full Stainless Steel Contact Parts',
      'High-Torque Motor',
    ],
    specifications: [
      { key: 'Motor Options', value: '1.5, 2, 3, 5 HP' },
      { key: 'Body Material', value: 'Stainless Steel' },
    ],
    industriesUsedIn: 'Hotels, Catering Kitchens, Curry & Gravy Processing Units.',
  },
  {
    _id: 'fallback-vegetable-cutting-machine',
    productName: 'Vegetable Cutting Machine',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Cutting & Gravy',
    modelNumber: 'KMS-VCM',
    image: { url: vegCuttingImg },
    shortDescription:
      'High-efficiency commercial vegetable cutter for uniform slicing, dicing, and shredding in hotel and catering kitchens.',
    availableModels: '0.5 HP',
    features: [
      'Uniform Slicing & Cutting',
      'High Speed Processing',
      'Compact & Safe Operation',
      'Easy Blade Replacement',
    ],
    specifications: [
      { key: 'Motor Power', value: '0.5 HP' },
      { key: 'Body Material', value: 'Stainless Steel Base' },
    ],
    industriesUsedIn: 'Hotels, Industrial Canteens, Catering Services, Food Processing.',
  },
  {
    _id: 'fallback-chopping-machine',
    productName: 'Chopping Machine',
    category: 'Hotel Catering, Food Processing Machineries',
    subcategory: 'Cutting & Gravy',
    modelNumber: 'KMS-CM',
    image: { url: choppingMachineImg },
    shortDescription:
      'Heavy-duty stainless steel vegetable and food chopping machine designed for bulk commercial preparation.',
    availableModels: '1, 2 HP',
    features: [
      'Heavy-Duty Stainless Steel Hopper',
      'Precision Cutting Blades',
      'Easy-Access Hinged Chamber',
      'Sturdy Floor Stand',
    ],
    specifications: [
      { key: 'Motor Options', value: '1 HP, 2 HP' },
      { key: 'Construction', value: 'Stainless Steel' },
    ],
    industriesUsedIn: 'Commercial Kitchens, Catering, Pickle & Food Processing Units.',
  },
  {
    _id: 'fallback-potato-onion-peeler',
    productName: 'Potato, Onion Peeler',
    category: 'Chips & Snacks Machineries',
    subcategory: 'Peelers & Dryers',
    modelNumber: 'KMS-POP',
    image: { url: potatoPeelerImg },
    shortDescription:
      'Fast abrasive stainless steel peeler for potatoes and onions, reducing manual prep time in chips and snacks manufacturing.',
    availableModels: '5, 10, 20 kg',
    features: [
      'Rapid Abrasive Peeling',
      'Minimal Wastage',
      'Stainless Steel Drum',
      'Water Inlet & Waste Outlet',
    ],
    specifications: [
      { key: 'Batch Capacities', value: '5, 10, 20 kg' },
      { key: 'Body Material', value: 'Stainless Steel' },
    ],
    industriesUsedIn: 'Chips Manufacturers, Hotels, Catering Kitchens, Snack Units.',
  },
  {
    _id: 'fallback-oil-dryer',
    productName: 'Oil Dryer',
    category: 'Chips & Snacks Machineries',
    subcategory: 'Peelers & Dryers',
    modelNumber: 'KMS-OD',
    image: { url: oilDryerImg },
    shortDescription:
      'Centrifugal stainless steel oil dryer for removing excess oil from fried chips, namkeen, and snacks.',
    availableModels: 'Commercial Centrifugal',
    features: [
      'High-Speed Centrifugal De-Oiling',
      'Stainless Steel Perforated Basket',
      'Crisper & Healthier Snacks',
      'Vibration-Free Base',
    ],
    specifications: [
      { key: 'Body Material', value: 'Stainless Steel' },
      { key: 'Operation', value: 'Centrifugal Spin Dryer' },
    ],
    industriesUsedIn: 'Chips & Namkeen Manufacturers, Bakeries, Sweet Stalls.',
  },
];
