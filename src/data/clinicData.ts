import { DoctorProfileData, ServiceItem, BlogPost, GalleryItem, FaqItem, Testimonial, ClinicLocation } from '../types';

export const CLINIC_INFO = {
  name: 'DiabetesFreeLife',
  tagline: 'Freedom from Diabetes with Evidence-Based Science',
  doctorName: 'Dr. Prattay Ghosh',
  doctorTitle: 'Best Diabetologist in Kolkata & Senior Consultant Diabetologist',
  doctorTagline: 'Voted the Best Diabetes Doctor in Kolkata',
  primaryPhone: '+91 98300 12345',
  secondaryPhone: '+91 98311 54321',
  emergencyPhone: '+91 98300 99911',
  whatsappNumber: '919830012345',
  email: 'care@diabetesfreelife.com',
  appointmentEmail: 'appointments@diabetesfreelife.com',
  instagramUrl: 'https://instagram.com/drprattayghosh.diabetes',
  youtubeUrl: 'https://youtube.com/@diabetesfreelife.kolkata',
  linkedinUrl: 'https://linkedin.com/in/dr-prattay-ghosh-diabetologist',
  facebookUrl: 'https://facebook.com/diabetesfreelife.kolkata',
  copyrightText: '© Best Diabetologist in Kolkata and Best Diabetes Doctor in Kolkata | Dr. Prattay Ghosh. All Rights Reserved.',
};

export const DOCTOR_PROFILE: DoctorProfileData = {
  name: 'Dr. Prattay Ghosh',
  title: 'Senior Consultant Diabetologist & Metabolic Physician',
  subtitle: 'Voted Best Diabetologist in Kolkata | Pioneer in Diabetes Reversal & CGM Therapy',
  experience: '15+ Years Experience',
  patientsTreated: '18,000+ Happy Patients',
  reversalRate: '88% Remission & Reduction in Type 2 Diabetes',
  rating: 4.9,
  reviewsCount: 1420,
  image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop', // Professional physician portrait
  qualifications: [
    'MBBS (Calcutta University - Medical College Kolkata)',
    'MD (General Medicine)',
    'Post Graduate Diploma in Diabetology (Cardiff University, UK)',
    'Fellowship in Advanced Diabetology & Endocrinology (Boston / USA)',
    'Certified in Continuous Glucose Monitoring & Insulin Pump Technologies (ADA)'
  ],
  memberships: [
    'Research Society for the Study of Diabetes in India (RSSDI)',
    'American Diabetes Association (ADA)',
    'European Association for the Study of Diabetes (EASD)',
    'Endocrine Society of Bengal (ESB)',
    'Indian Medical Association (IMA - Kolkata Chapter)'
  ],
  about: `Dr. Prattay Ghosh is widely recognized as the best diabetologist in Kolkata, having dedicated over 15 years to transforming diabetes care from passive lifelong medication to proactive metabolic health and reversal. With clinical training from top institutions in India and the UK, Dr. Ghosh focuses on identifying root causes such as insulin resistance, visceral adiposity, and metabolic inflammation rather than merely masking symptoms.`,
  philosophy: `Diabetes is not a life sentence—it is a metabolic signal. By blending continuous biosensing technology (CGM), precision bio-individualized nutrition, and tailored physical protocols, we empower our patients in Kolkata and across Eastern India to reclaim normal glucose levels, reduce medication dependency, and live energetic, complications-free lives.`,
  achievements: [
    'Voted "Best Diabetes Doctor in Kolkata" by Healthcare Excellence Summit 2024',
    'Conducted over 250+ community diabetes awareness & free screening camps across West Bengal',
    'Pioneered the Kolkata CGM (Continuous Glucose Monitoring) clinical registry',
    'Authored 20+ peer-reviewed papers on Indian Phenotype Diabetes & visceral fat management'
  ]
};

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'salt-lake',
    name: 'DiabetesFreeLife - Salt Lake City Center (Main Hub)',
    area: 'Salt Lake, Sector 1',
    address: 'Block BD-45, Near City Centre 1, Salt Lake, Kolkata, West Bengal 700064',
    phone: '+91 98300 12345',
    timings: '09:00 AM – 02:00 PM & 05:00 PM – 08:30 PM',
    days: 'Monday to Saturday (Sunday 10:00 AM – 01:00 PM)',
    landmark: 'Adjacent to BD Park, 2 mins from City Centre Metro',
    mapEmbedUrl: 'https://maps.google.com/?q=Salt+Lake+Sector+1+Kolkata',
    isMain: true,
  },
  {
    id: 'park-street',
    name: 'DiabetesFreeLife - Central Kolkata Executive Chamber',
    area: 'Park Street / Camac Street',
    address: '3rd Floor, Suite 302, 22 Camac Street, Park Street Area, Kolkata 700016',
    phone: '+91 98311 54321',
    timings: '04:00 PM – 08:00 PM',
    days: 'Tuesday, Thursday, Saturday',
    landmark: 'Opposite Industry House, Park Street Metro Station nearby',
    mapEmbedUrl: 'https://maps.google.com/?q=Camac+Street+Kolkata',
    isMain: false,
  },
  {
    id: 'dhakuria',
    name: 'DiabetesFreeLife - South Kolkata Consultation Clinic',
    area: 'Dhakuria / Jadavpur',
    address: '88/2 Gariahat Road South, Near Dhakuria Bridge, Kolkata 700031',
    phone: '+91 98300 99911',
    timings: '09:30 AM – 01:30 PM',
    days: 'Monday, Wednesday, Friday',
    landmark: 'Close to Dhakuria Railway Station / AMRI corridor',
    mapEmbedUrl: 'https://maps.google.com/?q=Dhakuria+Kolkata',
    isMain: false,
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'cgm-monitoring',
    title: 'Continuous Glucose Monitoring (CGM)',
    shortDesc: 'Real-time 24/7 interstitial glucose tracking without painful finger pricks to reveal hidden glycemic spikes.',
    fullDesc: 'Using cutting-edge biosensors (Freestyle Libre / Dexcom), we track 24/7 glucose fluctuations in real-time. This reveals exact glycemic reactions to specific foods (like rice, sweets, fruits), stress, and sleep patterns, allowing tailored precision therapy.',
    icon: 'Activity',
    tag: 'Flagship Tech',
    features: [
      'Zero finger-pricking real-time sensor application',
      '14-day comprehensive Ambulatory Glucose Profile (AGP)',
      'Time-in-Range (TIR) optimization (>70% target)',
      'Meal-by-meal glycemic response mapping'
    ],
    benefits: [
      'Eliminates dangerous silent nocturnal hypoglycemia',
      'Uncovers hidden post-meal blood sugar surges',
      'Data-driven medication tapering without guesswork'
    ],
    recommendedFor: 'Type 1, Type 2 diabetes on insulin/multiple oral drugs, and patients seeking scientific glucose control.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'diabetes-reversal',
    title: 'Type 2 Diabetes Reversal Program',
    shortDesc: 'Evidence-based metabolic reset protocol aimed at achieving normal HbA1c (<6.0%) and weaning off oral medications.',
    fullDesc: 'Our structured 90-day and 180-day Diabetes Reversal protocols target pancreatic beta-cell rejuvenation and hepatic fat depletion. Through medically supervised low-glycemic Mediterranean-Bengali nutrition, time-restricted eating, and insulin sensitivity restoration.',
    icon: 'Sparkles',
    tag: 'Highest Demand',
    features: [
      'Weekly doctor consultations and metric reviews',
      'Customized medical nutrition therapy (MNT)',
      'Progressive medication de-escalation protocol',
      'Dedicated health coach & continuous WhatsApp support'
    ],
    benefits: [
      'Reduction or complete cessation of daily tablets/insulin',
      'Sustainable weight loss (average 6-12 kg)',
      'Increased daytime energy and mental clarity'
    ],
    recommendedFor: 'Individuals diagnosed with Type 2 diabetes within the last 10 years or prediabetes wanting remission.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'personalized-treatment',
    title: 'Personalized Clinical Treatment Plans',
    shortDesc: 'Bespoke medical management for Type 1, Type 2, LADA, and complex metabolic conditions tailored to your biology.',
    fullDesc: 'No two diabetic individuals have the same metabolic profile. Dr. Prattay Ghosh formulates individual therapeutic roadmaps considering kidney function (eGFR), lipid ratios, liver enzymes, cardiovascular risk factors, and lifestyle routine.',
    icon: 'Stethoscope',
    features: [
      'Thorough clinical evaluation and biochemical panel review',
      'Next-generation GLP-1 and SGLT2 inhibitor optimization when indicated',
      'Organ protection protocols (Cardio-Renal preservation)',
      'Quarterly microvascular and macrovascular risk screening'
    ],
    benefits: [
      'Minimal drug burden with maximal therapeutic efficacy',
      'Prevention of diabetic kidney disease and retinopathy',
      'Holistic health management'
    ],
    recommendedFor: 'All adults and seniors struggling with uncontrolled blood sugar or complex comorbidities.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'diabetic-foot-neuropathy',
    title: 'Diabetic Foot & Neuropathy Clinic',
    shortDesc: 'Advanced biothesiometry, Doppler vascular assessment, and preventive podiatric care to protect feet.',
    fullDesc: 'Diabetic peripheral neuropathy and reduced circulation are leading causes of foot ulcers. Our specialized foot lab offers early sensory loss detection, customized diabetic footwear recommendations, wound care, and nerve revival therapies.',
    icon: 'Footprints',
    features: [
      'Digital biothesiometry vibration perception test',
      'Ankle-Brachial Index (ABI) vascular Doppler scan',
      'Plantar pressure distribution mapping',
      'Preventive callus and podiatric counseling'
    ],
    benefits: [
      'Early detection of nerve damage before numbness starts',
      'Protection against non-healing ulcers and amputations',
      'Relief from burning feet, tingling, and night cramps'
    ],
    recommendedFor: 'Anyone with diabetes for over 3 years, experiencing foot burning, numbness, or tingling.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gestational-diabetes',
    title: 'Gestational Diabetes (GDM) Care',
    shortDesc: 'Safe, compassionate, and precise blood sugar stabilization for expecting mothers to ensure baby & maternal safety.',
    fullDesc: 'Elevated blood sugar during pregnancy requires careful balance to safeguard both mother and fetus. We partner with your obstetrician to provide safe dietary guidance, gentle monitoring, and pregnancy-safe glucose management.',
    icon: 'HeartHandshake',
    features: [
      'Pregnancy-safe glucose targets & monitoring schedule',
      'Trimester-specific maternal nutrition guidance',
      'Post-partum diabetes prevention protocol',
      'Fetal growth monitoring coordination'
    ],
    benefits: [
      'Prevents high birth weight (macrosomia) and delivery complications',
      'Minimizes risks of neonatal hypoglycemia',
      'Protects mother from post-pregnancy permanent diabetes'
    ],
    recommendedFor: 'Pregnant women with borderline or elevated fasting/postprandial glucose (OGTT).',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'patient-education-diet',
    title: 'Comprehensive Patient Education & Diet',
    shortDesc: 'Practical, culturally tailored Bengali-Indian diet planning, carbohydrate counting, and lifestyle coaching.',
    fullDesc: 'We believe an educated patient is an empowered patient. Our clinical nutritionists teach you how to enjoy favorite Bengali foods (fish, seasonal vegetables, low-GI grains) with smart culinary modifications without feeling deprived.',
    icon: 'Apple',
    features: [
      'Personalized glycemic index (GI) & glycemic load (GL) guide',
      'Carbohydrate counting for insulin-dependent patients',
      'Dining out and festive season survival strategies (Durga Puja, Eid, Diwali)',
      'Home exercise regimens tailored for arthritic/sedentary adults'
    ],
    benefits: [
      'No restrictive crash diets or unrealistic starvation',
      'Family-friendly meal plans that everyone can enjoy',
      'Long-term sustainable lifestyle transformation'
    ],
    recommendedFor: 'Newly diagnosed patients and families looking for practical dietary clarity.',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Subrata Mukherjee',
    location: 'Salt Lake, Kolkata',
    age: 54,
    condition: 'Type 2 Diabetes (7 Years)',
    startingHba1c: '10.2%',
    currentHba1c: '5.8%',
    timeframe: '4 Months on Reversal Protocol',
    review: 'Dr. Prattay Ghosh gave me my life back. I was taking 4 tablets a day and was about to be put on daily insulin. Within 4 months of CGM monitoring and his structured diet, my HbA1c dropped from 10.2% to 5.8%. I am now completely off oral medicines!',
    rating: 5,
    medicationStatus: 'Stopped 4 daily tablets - In Remission',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Ananya Sen',
    location: 'Ballygunge, South Kolkata',
    age: 42,
    condition: 'Type 2 Diabetes & Fatty Liver',
    startingHba1c: '8.9%',
    currentHba1c: '6.1%',
    timeframe: '90 Days',
    review: 'The best thing about Dr. Ghosh is he does not prescribe handfuls of medicines. He explained insulin resistance so clearly using CGM graphs. He tailored a diet that included Bengali food like machher jhol without sugar spikes. Truly the best diabetologist in Kolkata.',
    rating: 5,
    medicationStatus: 'Medication reduced by 75%',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Debashis Roy',
    location: 'New Town, Kolkata',
    age: 61,
    condition: 'Diabetes with Severe Neuropathy',
    startingHba1c: '9.5%',
    currentHba1c: '6.4%',
    timeframe: '6 Months',
    review: 'I had severe burning sensation in my feet that kept me awake all night. After testing in his advanced foot clinic and undergoing Dr. Ghosh’s treatment plan, the burning has vanished by 90% and my sugar is strictly in control. Very polite and attentive doctor.',
    rating: 5,
    medicationStatus: 'Neuropathy pain resolved',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't4',
    name: 'Priyanka Banerjee',
    location: 'Howrah / Kolkata',
    age: 31,
    condition: 'Gestational Diabetes (28th Week)',
    startingHba1c: '7.4%',
    currentHba1c: '5.4%',
    timeframe: 'Pregnancy Term Care',
    review: 'When I was diagnosed with gestational diabetes, I was terrified for my baby. Dr. Prattay Ghosh guided me with immense patience. His continuous support on WhatsApp whenever I had diet doubts was unbelievable. Delivered a healthy 3.1 kg baby boy!',
    rating: 5,
    medicationStatus: 'Healthy Delivery, Normal Fasting Post-Partum',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Reverse Type 2 Diabetes in Kolkata: The Science of Insulin Resistance',
    slug: 'how-to-reverse-type-2-diabetes-kolkata',
    category: 'Reversal',
    excerpt: 'Discover why diabetes is not a progressive irreversible disease. Learn how targeting visceral fat and insulin sensitivity can normalize HbA1c without heavy medications.',
    readTime: '6 min read',
    date: 'August 24, 2026',
    author: 'Dr. Prattay Ghosh',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop',
    tags: ['Diabetes Reversal', 'Insulin Resistance', 'HbA1c Target', 'Kolkata Health'],
    content: [
      'For decades, standard medicine viewed Type 2 Diabetes as a chronic, irreversibly progressive condition. Patients were told they would eventually progress from one pill to three pills, and finally to lifelong insulin injections.',
      'Groundbreaking studies (such as the UK DiRECT trial and Asian phenotype metabolic studies) have conclusively proven that Type 2 Diabetes is primarily an overflow disorder driven by ectopic fat storage inside the liver and pancreas.',
      'When you reduce visceral and hepatic fat, your pancreas regains its natural ability to produce insulin in appropriate amounts. Our clinical experience in Kolkata demonstrates that patients diagnosed within 10 years can achieve complete drug-free remission with scientific nutritional protocols.'
    ]
  },
  {
    id: 'b2',
    title: 'Continuous Glucose Monitoring (CGM): Why Finger Pricking Is Becoming Obsolete',
    slug: 'cgm-continuous-glucose-monitoring-benefits',
    category: 'Technology',
    excerpt: 'A single fasting blood test only gives you 1 snapshot out of 1,440 minutes in a day. Learn how 24/7 continuous glucose sensors prevent silent nocturnal hypoglycemia and dangerous post-meal spikes.',
    readTime: '5 min read',
    date: 'August 18, 2026',
    author: 'Dr. Prattay Ghosh',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
    tags: ['CGM Sensor', 'Dexcom', 'Freestyle Libre', 'Time in Range'],
    content: [
      'Traditional blood sugar monitoring via finger pricks gives you only isolated snapshots. A patient with a seemingly "normal" fasting glucose of 110 mg/dL might be spiking to 260 mg/dL after lunch and dropping to 60 mg/dL at 3 AM.',
      'Continuous Glucose Monitoring (CGM) places a tiny water-resistant filament under your skin that records interstitial glucose readings every 5 minutes—totaling 288 readings per day.',
      'By analyzing this Ambulatory Glucose Profile (AGP), we pinpoint exactly which foods trigger steep spikes. Many Kolkata patients are shocked to discover that certain "healthy" whole-wheat biscuits or fruit juices trigger higher glycemic surges than a portion of brown rice with dal and fish.'
    ]
  },
  {
    id: 'b3',
    title: 'The Bengali Diabetic Diet Guide: Enjoying Fish, Rice, and Vegetables Safely',
    slug: 'bengali-diabetic-diet-guide-rice-fish-sweets',
    category: 'Nutrition',
    excerpt: 'You do not need to give up Bengali home cooking to control diabetes. Here are 5 practical culinary tweaks for traditional Kolkata meals that keep glucose flat.',
    readTime: '7 min read',
    date: 'August 10, 2026',
    author: 'Dr. Prattay Ghosh & Clinical Nutrition Team',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
    tags: ['Diabetic Diet', 'Bengali Food', 'Glycemic Index', 'Rice Alternatives'],
    content: [
      'One of the most frequent complaints from diabetes patients in West Bengal is that standard diet charts completely ban rice, potatoes, and local dishes, recommending foreign oats and boiled salads that are impossible to sustain.',
      'Rule 1: Sequence Your Plate. Always eat fiber (leafy saag, cucumber salad, shukto) first, protein (Rohu/Katla fish, eggs, paneer) second, and carbohydrates (rice/roti) last. This order slows stomach emptying and cuts the post-meal glucose spike by up to 45%.',
      'Rule 2: Switch to Parboiled or Hand-Pounded Low-GI rice and practice portion control. Combine 1 cup of rice with 2 cups of seasonal vegetables and fresh fish.'
    ]
  },
  {
    id: 'b4',
    title: 'Diabetic Foot Care: 7 Warning Signs You Should Never Ignore',
    slug: 'diabetic-foot-care-warning-signs-neuropathy',
    category: 'Management',
    excerpt: 'Numbness, tingling, burning soles, and cold feet are early indicators of diabetic neuropathy. Learn how to prevent foot complications with simple daily habits.',
    readTime: '4 min read',
    date: 'July 29, 2026',
    author: 'Dr. Prattay Ghosh',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop',
    tags: ['Foot Neuropathy', 'Diabetic Foot', 'Biothesiometry', 'Nerve Health'],
    content: [
      'High blood sugar over months gradually damages small blood vessels feeding the peripheral nerves, leading to diabetic neuropathy. Because sensation is diminished, small blisters or cuts go unnoticed until an infection develops.',
      'Check your feet daily under good light. Look for calluses, cracks between toes, or color changes. Never walk barefoot—even inside your home on marble floors.',
      'Visit our specialized foot clinic at DiabetesFreeLife once every 6 months for a computerized biothesiometry screening and vascular Doppler assessment.'
    ]
  },
  {
    id: 'b5',
    title: 'Understanding HbA1c: What Your 3-Month Glucose Average Really Means',
    slug: 'understanding-hba1c-targets-and-eag',
    category: 'Lifestyle',
    excerpt: 'Why HbA1c is the gold standard metric in diabetes management, how it correlates with estimated average glucose (eAG), and why personalized targets matter.',
    readTime: '5 min read',
    date: 'July 15, 2026',
    author: 'Dr. Prattay Ghosh',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop',
    tags: ['HbA1c', 'Lab Tests', 'Estimated Average Glucose', 'Diabetes Goals'],
    content: [
      'Hemoglobin A1c measures the percentage of red blood cells coated with sugar over their 90-120 day lifespan. Unlike a finger prick test that fluctuates within minutes, HbA1c provides an uncheatable window into long-term control.',
      'Normal: Below 5.7% | Prediabetes: 5.7% to 6.4% | Diabetes: 6.5% and above.',
      'Every 1% reduction in HbA1c reduces microvascular complications (kidney damage, nerve pain, vision loss) by approximately 37% and cardiovascular events by 14%.'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'State-of-the-Art Consultation Suite (Salt Lake Clinic)',
    category: 'Clinic & Chambers',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
    description: 'Ergonomic, hygienic, and comforting doctor consultation chambers equipped with digital health records.'
  },
  {
    id: 'g2',
    title: 'Continuous Glucose Sensor Application Station',
    category: 'Advanced Technology',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
    description: 'Precision painless application of 14-day biosensors for real-time glycemic tracking.'
  },
  {
    id: 'g3',
    title: 'Computerized Diabetic Foot & Biothesiometry Lab',
    category: 'Advanced Technology',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop',
    description: 'Digital nerve vibration perception threshold test and Doppler vascular flow examination.'
  },
  {
    id: 'g4',
    title: 'Community Diabetes Awareness Camp in Kolkata',
    category: 'Patient Education',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
    description: 'Free public health screening, HbA1c testing, and doctor counseling camps across Kolkata.'
  },
  {
    id: 'g5',
    title: 'Interactive Bengali Diabetic Culinary & Nutrition Workshop',
    category: 'Patient Education',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
    description: 'Live interactive masterclass teaching patients how to prepare low-glycemic traditional dishes.'
  },
  {
    id: 'g6',
    title: 'Awarded "Best Diabetes Doctor in Kolkata" 2024',
    category: 'Awards & Seminars',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
    description: 'Dr. Prattay Ghosh receiving top honors at the Eastern India Healthcare Leadership Summit.'
  },
  {
    id: 'g7',
    title: 'Executive Chamber at Camac Street / Park Street',
    category: 'Clinic & Chambers',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
    description: 'Centrally located luxury clinic with dedicated waiting lounge and immediate testing.'
  },
  {
    id: 'g8',
    title: 'International Diabetology Conference Keynote Presentation',
    category: 'Awards & Seminars',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop',
    description: 'Presenting clinical research on CGM outcomes in South Asian diabetes management.'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    category: 'General',
    question: 'Why is Dr. Prattay Ghosh regarded as the best diabetologist in Kolkata?',
    answer: 'Dr. Prattay Ghosh combines 15+ years of specialist experience with advanced UK and US training. Unlike traditional approaches focused solely on lifelong medication escalation, Dr. Ghosh leverages Continuous Glucose Monitoring (CGM) sensors, root-cause insulin resistance analysis, and personalized metabolic reversal protocols. His compassionate, patient-first care has helped over 18,000 patients achieve optimal glycemic control.'
  },
  {
    id: 'f2',
    category: 'Reversal',
    question: 'Can Type 2 diabetes really be reversed or put into remission?',
    answer: 'Yes! International scientific trials (such as DiRECT) and our clinical registry show that Type 2 diabetes can enter drug-free remission, especially when diagnosed within 10 years. By systematically reducing visceral and hepatic fat through medically supervised nutrition, intermittent fasting, and physical movement, the pancreas can resume producing healthy insulin.'
  },
  {
    id: 'f3',
    category: 'Appointments',
    question: 'How do I book an appointment with Dr. Prattay Ghosh?',
    answer: 'You can book directly via our website using the "Request Appointment" page, call our clinic reception at +91 98300 12345, or tap the WhatsApp button for instant slot confirmation. We offer both In-Clinic consultations (Salt Lake, Park Street, Dhakuria) and HD Online Video Tele-consultations for patients outside Kolkata.'
  },
  {
    id: 'f4',
    category: 'General',
    question: 'What is Continuous Glucose Monitoring (CGM) and how does it work?',
    answer: 'A CGM is a coin-sized water-resistant biosensor placed painlessly on your upper arm. It tracks glucose levels every 5 minutes for 14 days and sends graphs directly to your smartphone. This reveals exact glucose spikes from specific foods, night-time drops, and daily patterns without finger pricking.'
  },
  {
    id: 'f5',
    category: 'Diet & Nutrition',
    question: 'Will I have to stop eating Bengali food like rice, fish, and potatoes?',
    answer: 'No! We do not believe in unrealistic foreign diet charts. Our clinical nutritionists teach you food sequencing (fiber first, protein second, carbs last), low-GI grain substitutes, and healthy cooking techniques for authentic Bengali dishes like Machher Jhol, Shukto, and Dal so you can enjoy meals with family while maintaining steady blood sugar.'
  },
  {
    id: 'f6',
    category: 'Appointments',
    question: 'What documents or lab reports should I bring to my first consultation?',
    answer: 'Please bring your most recent HbA1c report (within 3 months), Fasting & Post-Meal Blood Glucose, Lipid Profile, Kidney Function Test (Serum Creatinine/eGFR), Urine Microalbumin, and a complete list of current prescription medicines.'
  },
  {
    id: 'f7',
    category: 'Emergency',
    question: 'What should I do if blood sugar drops below 70 mg/dL (Hypoglycemia)?',
    answer: 'Follow the "Rule of 15": Immediately consume 15 grams of fast-acting simple carbohydrates (3-4 glucose tablets, half glass of fruit juice, or 1 tablespoon of sugar/honey). Rest for 15 minutes and recheck glucose. If still under 70 mg/dL, repeat. For severe confusion or unconsciousness, contact our emergency helpline at +91 98300 99911 or visit the nearest emergency room immediately.'
  },
  {
    id: 'f8',
    category: 'Diet & Nutrition',
    question: 'Are artificial sweeteners and diabetic biscuits safe to consume daily?',
    answer: 'Most commercially marketed "diabetic biscuits" still contain refined flours (maida), palm oil, and maltodextrin, which can spike blood sugar rapidly despite having no added table sugar. We recommend natural, whole-food snacks such as roasted chana, walnuts, almonds, boiled sprouts, or chia seeds instead.'
  }
];
