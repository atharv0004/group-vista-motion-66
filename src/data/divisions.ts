// Logistics Clients (only the client-approved list)
import logApl from '@/assets/logisticsClients/apl-logistics.png';
import logBalajee from '@/assets/logisticsClients/balajee-infratech-constructions.png';
import logDynamic from '@/assets/logisticsClients/dynamic-conglomerate.jpeg';
import logExzod from '@/assets/logisticsClients/exzod.png';
import logFairmacs from '@/assets/logisticsClients/fairmacs-shipping.jpeg';
import logFlowmic from '@/assets/logisticsClients/Flowmic-global-logistics.jpg';
import logHighSpirit from '@/assets/logisticsClients/high-spirit.png';
import logIndofil from '@/assets/logisticsClients/Indofil.jpg';
import logJohnson from '@/assets/logisticsClients/johnson.png';
import logLogisTech from '@/assets/logisticsClients/logis-tech-india.png';
import logMahindra from '@/assets/logisticsClients/mahindra-logistics.png';
import logPittie from '@/assets/logisticsClients/pittie-group.png';
import logRasna from '@/assets/logisticsClients/rasna.jpg';
import logReliance from '@/assets/logisticsClients/Reliance Retail.png';
import logRevival from '@/assets/logisticsClients/revival-engineers.png';
import logStanglobe from '@/assets/logisticsClients/stanglobe.png';
import logSweet from '@/assets/logisticsClients/sweet-industries.png';
import logTrufrost from '@/assets/logisticsClients/trustfrost.png';
import logWanbury from '@/assets/logisticsClients/wanbury.png';
import logWeikfield from '@/assets/logisticsClients/Weikfield.png';
import logWelspun from '@/assets/logisticsClients/Welspun.png';

// Enterprise Clients (only the client-approved list)
import entAbhisri from '@/assets/EnterpriseClients/abhisri-service-pvt.jpeg';
import entAum from '@/assets/EnterpriseClients/aum-industrial-packaging.jpeg';
import entFainger from '@/assets/EnterpriseClients/fainger-engineering.jpeg';
import entKalpataru from '@/assets/EnterpriseClients/kalpataru.jpeg';
import entMedimek from '@/assets/EnterpriseClients/Medimek.jpeg';
import entSeabird from '@/assets/EnterpriseClients/seabirf.png';
import entWabag from '@/assets/EnterpriseClients/wabag.jpeg';

// Enviro Clients (only the client-approved list)
import envColdstar from '@/assets/EnviroClients/coldstar.jpeg';
import envFarm2Plate from '@/assets/EnviroClients/farm2plate.jpeg';
import envJubilant from '@/assets/EnviroClients/jubilant-foodworks.jpeg';
import envMelghat from '@/assets/EnviroClients/Melghat-cold-chain.png';
import envTwoBrothers from '@/assets/EnviroClients/two-brothers-organic-farms.jpeg';
import envUnilever from '@/assets/EnviroClients/Unilever.png';
import envVeeba from '@/assets/EnviroClients/Veeba.png';
import envWipro from '@/assets/EnviroClients/wipro.webp';

export interface DivisionClient {
  name: string;
  logo: string;
}

export interface DivisionService {
  title: string;
  description: string;
  features: string[];
  icon: string;
  image: string;
}

export interface DivisionConfig {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  description: string;
  mission: string;
  heroImage: string;
  overlayClassName: string;
  textColorClass: string;
  mutedTextColorClass: string;
  subtleTextColorClass: string;
  contactButtonClassName: string;
  accentColor: string;
  features: string[];
  services: DivisionService[];
  clients: DivisionClient[];
}

export const logisticsDivision: DivisionConfig = {
  metaTitle: 'Economic Logistics | Pan-India Transport, Freight & Warehousing',
  metaDescription:
    'Integrated Pan-India FTL road transport, reefer transportation, trailers, warehousing, manpower, and sea freight solutions by Economic Logistics.',
  title: 'ECONOMIC LOGISTICS',
  subtitle: 'Integrated Transport & Logistics Solutions Across India',
  description:
    'Headquartered in Navi Mumbai, we offer Pan India logistics services with passion and commitment through empowered teams and innovative multilevel transport models, ensuring timely, safe, and reliable freight movement.',
  mission:
    'To be the most dependable and environmentally conscious logistics provider in India. Our goal is to offer cost-effective, technology-driven transportation solutions while ensuring safe, timely delivery and exceptional customer satisfaction.',
  heroImage: 'https://cdn.pixabay.com/photo/2024/07/25/14/54/truck-8921536_1280.jpg',
  overlayClassName: 'bg-gradient-to-br from-red-600/60 to-red-800/70',
  textColorClass: 'text-red-50',
  mutedTextColorClass: 'text-red-50/90',
  subtleTextColorClass: 'text-red-50/80',
  contactButtonClassName: 'bg-white text-red-600 hover:bg-gray-100 hover:text-red-700',
  accentColor: 'text-red-600',
  features: [
    'Pan India Network',
    '24x7 Dedicated Support',
    'Customized Freight Solutions',
    'All-weather Vehicles',
    'Just-in-Time Transit Scheduling',
    'Supply Chain Optimization',
    'SIM & GPS Based Tracking',
    'Real-Time Reporting & E-POD',
    'Cost-Effective Logistics',
    'MIS and Customer Ledger Reports',
  ],
  services: [
    {
      title: 'Road Transport – FTL',
      description:
        'Pan India Full Truck Load (FTL) transportation with specialized fleet options for temperature-controlled and heavy cargo.',
      features: [
        'FTL (Full Truck Load)',
        'Reefer Transportation',
        'Trailers and ODC Vehicles',
        'Real-time GPS tracking & transit reporting',
      ],
      icon: '🚛',
      image:
        'https://images.unsplash.com/photo-1716512060259-d114cfba13e8?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Warehousing Solutions',
      description:
        'End-to-end warehouse design, management, and distribution operations.',
      features: [
        'Strategically located warehouses',
        'Inventory control systems',
        'Order fulfillment & cross-docking',
        'Integrated IT systems',
        'Real-time visibility of inventory',
      ],
      icon: '🏬',
      image:
        'https://plus.unsplash.com/premium_photo-1749149653926-b6942cd3db56?q=80&w=1955&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Sea Freight & Global Logistics',
      description:
        'Export/import logistics, LCL/FCL, and specialized international routes.',
      features: [
        'Global LCL/FCL & break bulk',
        'Service to Africa & Moscow (via Odessa)',
        'Port coverage across India',
        'DDP/DDU & round-trip tank movements',
        '24/7 cargo tracking & monitoring',
      ],
      icon: '🚢',
      image:
        'https://images.unsplash.com/photo-1605745341112-85968b19335b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
  ],
  clients: [
    { name: 'Flowmic', logo: logFlowmic },
    { name: 'Indofil', logo: logIndofil },
    { name: 'Dynamic Conglomerate', logo: logDynamic },
    { name: 'Rasna', logo: logRasna },
    { name: 'Reliance Retail', logo: logReliance },
    { name: 'Welspun', logo: logWelspun },
    { name: 'Weikfield', logo: logWeikfield },
    { name: 'Fairmacs Shipping', logo: logFairmacs },
    {
      name: 'Leap India',
      logo: 'https://res.cloudinary.com/dxqsygmg1/image/upload/v1750098010/leapindia_p9vhr6.webp',
    },
    { name: 'APL Logistics', logo: logApl },
    { name: 'Balajee Infratech & Constructions', logo: logBalajee },
    { name: 'ExZod', logo: logExzod },
    { name: 'High Spirit', logo: logHighSpirit },
    { name: 'Johnson', logo: logJohnson },
    { name: 'Logis-Tech India', logo: logLogisTech },
    { name: 'Mahindra Logistics', logo: logMahindra },
    { name: 'Pittie Group', logo: logPittie },
    { name: 'Revival Engineers', logo: logRevival },
    { name: 'Stanglobe', logo: logStanglobe },
    { name: 'Sweet Industries', logo: logSweet },
    { name: 'Trufrost', logo: logTrufrost },
    { name: 'Wanbury', logo: logWanbury },
  ],
};

export const enterprisesDivision: DivisionConfig = {
  metaTitle: 'Economic Enterprises | Wooden Packaging, Manpower & Operational Support',
  metaDescription:
    'Wooden packaging & pallets, manpower solutions, equipment support, commodity trading, and RTO & ODC permissions (24 x 7 support) across India.',
  title: 'ECONOMIC ENTERPRISE',
  subtitle: 'One Stop Solution For All Manpower & Operational Needs',
  description:
    'From wooden packaging & pallets, manpower, and machinery to compliance, RTO & ODC permissions, and real-time support, Economic Enterprises provides end-to-end business support across warehousing, facility management, trading, and beyond. We serve clients across India with scalable, reliable, and customized solutions.',
  mission:
    'To empower clients by delivering reliable wooden packaging, manpower, equipment, and operational solutions—enabling efficiency, scalability, and business growth. We aim to be the trusted partner for businesses seeking real-time support, compliance, and expansion-ready services.',
  heroImage:
    'https://static.vecteezy.com/system/resources/previews/049/461/667/non_2x/smiling-team-of-construction-workers-on-a-building-site-wearing-yellow-helmets-photo.jpeg',
  overlayClassName: 'bg-gradient-to-br from-neutral-800/80 via-neutral-700/70 to-neutral-600/60',
  textColorClass: 'text-blue-50',
  mutedTextColorClass: 'text-blue-50/90',
  subtleTextColorClass: 'text-blue-50/80',
  contactButtonClassName: 'bg-white text-blue-600 hover:bg-gray-100 hover:text-blue-700',
  accentColor: 'text-blue-600',
  features: [
    'Wooden Packaging & Pallets',
    'Manpower Solutions',
    'Equipment Support',
    'Commodity Trading',
    'RTO & ODC Permissions (24 x 7 Support)',
  ],
  services: [
    {
      title: 'Wooden Packaging & Pallets',
      description:
        'Durable, customized wooden packaging boxes, crates, and pallets designed for safe domestic and export cargo movement.',
      features: [
        'Engineered Wooden Boxes & Crates (Laminated & Tarpaulin protective boxes)',
        'Industrial Wooden Pallets & Pinewood Pallets',
        'Chemical & Fumigated Pallets',
        'Protective Export Packaging Materials & VCI anti-corrosion solutions',
        'Every product is made for real industrial conditions',
      ],
      icon: '📦',
      image:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Manpower Solutions',
      description:
        'Tailored manpower support for warehousing, retail, logistics, and corporate needs',
      features: [
        'Warehouse staff (pickers, loaders, SAP/ERP operators)',
        'Retail staff (packers, scanners, delivery personnel)',
        'Construction manpower',
        'Contract staffing & payroll solutions',
        'RTO & ODC Permissions (24 x 7 Support)',
      ],
      icon: '🧑‍💼',
      image:
        'https://images.unsplash.com/photo-1614127938540-a1139bee1841?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U0tJTExFRCUyMEVNUExPWVlFU3xlbnwwfHwwfHx8MA%3D%3D',
    },
    {
      title: 'Commodity Trading Services',
      description: 'Efficient sourcing, storage, and trading of commodities',
      features: [
        'Commodity sourcing from reliable producers',
        'Storage and warehousing solutions for perishables',
        'B2B trade partnerships with retailers and wholesalers',
      ],
      icon: '🛒',
      image:
        'https://res.cloudinary.com/dxqsygmg1/image/upload/v1750229792/WhatsApp_Image_2025-06-18_at_12.25.32_PM_ajfvj0.jpg',
    },
  ],
  clients: [
    { name: 'AUM Industrial Packaging', logo: entAum },
    { name: 'Seabird', logo: entSeabird },
    { name: 'Medimek Industries', logo: entMedimek },
    { name: 'Fainger Engineering', logo: entFainger },
    { name: 'Abhishri Services', logo: entAbhisri },
    {
      name: 'East India Udyog',
      logo: 'https://res.cloudinary.com/dxqsygmg1/image/upload/v1750100550/East_India_Udyog_ltd_j2mypp.png',
    },
    { name: 'VA Tech Wabag Ltd', logo: entWabag },
    { name: 'Kalpataru Projects International Limited', logo: entKalpataru },
  ],
};

export const enviroDivision: DivisionConfig = {
  metaTitle: 'Economic Enviro Solutions | Eco-Friendly Waste Management Solution',
  metaDescription:
    'Certified destruction, hazardous waste handling, site assessment, and compliant eco-friendly waste management solution across India.',
  title: 'ECONOMIC ENVIRO SOLUTIONS PVT LTD',
  subtitle: 'Eco-Friendly Waste Management for a Healthier World',
  description:
    'We provide clean, efficient, and compliant waste management solutions to leading pharmaceutical, FMCG, cosmetics, and personal care companies across India. Our Pan-India presence and logistics integration ensure seamless operations and certified destruction services.',
  mission:
    "To lead India's waste management sector through eco-friendly, regulation-compliant destruction and logistics solutions. We are committed to reducing environmental impact for our clients through reliable service, strict safety standards, and a customer-first approach.",
  heroImage: 'https://cdn.pixabay.com/photo/2023/07/06/18/12/recycled-8111001_1280.jpg',
  overlayClassName: 'bg-gradient-to-br from-green-800/60 to-green-500/40',
  textColorClass: 'text-green-50',
  mutedTextColorClass: 'text-green-50/90',
  subtleTextColorClass: 'text-green-50/80',
  contactButtonClassName: 'bg-white text-green-600 hover:bg-gray-100 hover:text-green-700',
  accentColor: 'text-green-600',
  features: [
    'Pan-India Waste Collection & Disposal',
    'Site Assessment and Remediation',
    'Certified Destruction of Expired/Damaged Goods',
    'Carbon Footprint Reduction Strategies',
    'Logistics-Integrated Waste Management',
    'Hazardous Waste Handling',
    'Eco-Friendly Waste Practices',
    'Single Source Process Implementation',
    'Regulatory Compliance',
    'Workforce Trained in Safety Standards',
  ],
  services: [
    {
      title: 'Waste Management',
      description:
        'End-to-end waste management services across India with certified destruction and regulatory compliance.',
      features: [
        'Pan-India pickup and disposal',
        'Recycling and destruction of expired/damaged goods',
        'Hazardous waste handling',
        'Regulatory and compliance documentation',
        'Single source implementation',
      ],
      icon: '🗑️',
      image:
        'https://res.cloudinary.com/dxqsygmg1/image/upload/v1750231965/combined-image-2025-06-18T07-32-29-288Z_uehndp.png',
    },
    {
      title: 'Site Assessment',
      description:
        'Thorough site assessments to ensure safe and compliant waste handling procedures.',
      features: [
        'Site surveys and risk identification',
        'Environmental safety evaluations',
        'Waste flow planning and logistics',
        'Compliance audits',
        'Customized action plans',
      ],
      icon: '📍',
      image:
        'https://wallpapers.com/images/hd/warehouse-pictures-1920-x-1080-v2i20gqoekxqoikl.jpg',
    },
    {
      title: 'Climate Solutions',
      description:
        'Strategies that support carbon footprint reduction and eco-efficiency.',
      features: [
        'Carbon reduction strategies',
        'Green logistics integration',
        'Sustainability awareness training',
        'Eco-efficiency planning',
        'Climate-conscious waste methods',
      ],
      icon: '🌍',
      image: 'https://cdn.pixabay.com/photo/2020/01/15/09/13/co2-4767388_1280.jpg',
    },
    {
      title: 'Certified Destruction Services',
      description:
        'Secure and compliant destruction and disposal of expired, damaged, or regulated goods across India.',
      features: [
        'Certificate of Destruction/Disposal',
        'Compliance with government regulations',
        'Destruction of pharmaceutical and FMCG products',
        'Trained and certified operational workforce',
        'End-to-end secure chain of custody',
      ],
      icon: '✅',
      image:
        'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZmFjdG9yeXxlbnwwfHwwfHx8MA%3D%3D',
    },
  ],
  clients: [
    { name: 'Veeba', logo: envVeeba },
    { name: 'Melghat', logo: envMelghat },
    { name: 'Hindustan Unilever', logo: envUnilever },
    { name: 'ColdStar', logo: envColdstar },
    { name: 'Jubilant FoodWorks', logo: envJubilant },
    { name: 'Two Brothers', logo: envTwoBrothers },
    { name: 'Wipro', logo: envWipro },
    { name: 'F2P Food Services', logo: envFarm2Plate },
  ],
};

export const featuredHomeClients: DivisionClient[] = [
  { name: 'Hindustan Unilever', logo: envUnilever },
  { name: 'Reliance Retail', logo: logReliance },
  { name: 'Wipro', logo: envWipro },
  { name: 'Welspun', logo: logWelspun },
  { name: 'Seabird', logo: entSeabird },
  { name: 'Jubilant FoodWorks', logo: envJubilant },
  { name: 'Rasna', logo: logRasna },
  { name: 'Indofil', logo: logIndofil },
  { name: 'Veeba', logo: envVeeba },
  { name: 'Weikfield', logo: logWeikfield },
  { name: 'Kalpataru Projects International Limited', logo: entKalpataru },
  { name: 'VA Tech Wabag Ltd', logo: entWabag },
];
