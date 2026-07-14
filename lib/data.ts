// ============================================================
// EDIT ALL DOCTOR/CLINIC DETAILS HERE
// ============================================================

export const DOCTOR = {
  name: "Dr. Arjun Mehta",
  nameShort: "Dr. Mehta",
  qualifications: "MBBS, MD (Medicine)",
  specialty: "General Medicine & Cardiology",
  experience: "15+",
  patients: "10,000+",
  rating: "4.9",
  reviews: "500+",
  established: "2010",
  phone: "+91 9426184860",
  phoneRaw: "919426184860",
  email: "clinic@example.com",
  whatsappMessage:
    "Hi%20Dr.%20Arjun%20Mehta%20-%20I%20want%20to%20book%20an%20appointment",
};

export const CLINIC = {
  name: "Mehta SuperSpeciality Clinic",
  address: "102, Alkapuri Arcade, Alkapuri",
  city: "Vadodara, Gujarat 390007",
  fullAddress: "102, Alkapuri Arcade, Alkapuri, Vadodara, Gujarat 390007",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5!2d73.1812!3d22.3118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5873b1a09c7%3A0x2b0e5a3baf8f4e77!2sAlkapuri%2C%20Vadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890",
  hours: {
    weekdays: "Mon–Sat: 9:00 AM – 8:00 PM",
    sunday: "Sunday: 10:00 AM – 2:00 PM",
    emergency: "Emergency: 24/7 (call only)",
  },
};

export const SERVICES = [
  {
    id: "general",
    title: "General Checkup",
    icon: "Stethoscope",
    description:
      "Comprehensive health evaluation, blood pressure monitoring, and routine examinations for all age groups.",
    price: "₹499",
    duration: "30 min",
  },
  {
    id: "cardiology",
    title: "Cardiology",
    icon: "Heart",
    description:
      "Expert cardiac care including ECG, echocardiography, and management of heart conditions.",
    price: "₹799",
    duration: "45 min",
  },
  {
    id: "lab",
    title: "Lab Tests",
    icon: "Microscope",
    description:
      "In-house diagnostic lab with CBC, lipid profile, blood sugar, thyroid, and 50+ tests.",
    price: "₹299",
    duration: "Same day",
  },
  {
    id: "preventive",
    title: "Preventive Health",
    icon: "Activity",
    description:
      "Full body health packages, vaccinations, and lifestyle counselling for disease prevention.",
    price: "₹999",
    duration: "60 min",
  },
  {
    id: "emergency",
    title: "Emergency Care",
    icon: "Ambulance",
    description:
      "24/7 emergency support for acute medical conditions. Home visits available for critical cases.",
    price: "On call",
    duration: "Immediate",
  },
  {
    id: "prescription",
    title: "Online Prescription",
    icon: "Pill",
    description:
      "Digital prescriptions via WhatsApp for follow-up patients. Convenient and fast.",
    price: "₹199",
    duration: "15 min",
  },
];

export const DOCTORS = [
  {
    id: "arjun",
    name: "Dr. Arjun Mehta",
    specialty: "General Medicine & Cardiology",
    experience: "15 Years",
    slots: 8,
    available: true,
    image: "/images/doctor.jpg",
  },
  {
    id: "priya",
    name: "Dr. Priya Shah",
    specialty: "General Physician",
    experience: "8 Years",
    slots: 5,
    available: true,
    image: null,
  },
  {
    id: "rahul",
    name: "Dr. Rahul Desai",
    specialty: "Internal Medicine",
    experience: "10 Years",
    slots: 0,
    available: false,
    nextAvailable: "Tomorrow",
    image: null,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    date: "2 months ago",
    text: "Dr. Arjun Mehta is absolutely the best doctor in Vadodara. Very professional and genuinely caring. The clinic is spotless and modern. He took time to explain everything clearly. Highly recommended!",
    avatar: "RS",
    verified: true,
  },
  {
    id: 2,
    name: "Meena Patel",
    rating: 5,
    date: "3 months ago",
    text: "Excellent experience! Got my appointment within minutes online. The staff is very courteous and the doctor's diagnosis was spot-on. Reports came same day. Five stars easily!",
    avatar: "MP",
    verified: true,
  },
  {
    id: 3,
    name: "Suresh Joshi",
    rating: 5,
    date: "1 month ago",
    text: "Very impressed with the level of care. Dr. Mehta is thorough and patient. He explained my cardiac condition in detail and the follow-up was excellent. The WhatsApp prescription feature is super convenient.",
    avatar: "SJ",
    verified: true,
  },
  {
    id: 4,
    name: "Anita Verma",
    rating: 5,
    date: "5 months ago",
    text: "Came in for a routine check-up and was pleasantly surprised by the modern facilities. Zero waiting time with the online booking. Dr. Mehta is extremely knowledgeable and empathetic.",
    avatar: "AV",
    verified: true,
  },
  {
    id: 5,
    name: "Kiran Modi",
    rating: 5,
    date: "6 months ago",
    text: "Best clinic in Alkapuri, Vadodara! Very clean, well-organized. The lab results were delivered digitally on the same day. Dr. Mehta is truly a gem — thorough, kind, and professional.",
    avatar: "KM",
    verified: true,
  },
  {
    id: 6,
    name: "Deepak Trivedi",
    rating: 5,
    date: "4 months ago",
    text: "Had an emergency at midnight and Dr. Mehta was reachable. The 24/7 support is real and extremely reassuring. Outstanding medical care and brilliant bedside manner.",
    avatar: "DT",
    verified: true,
  },
];

export const FAQ_ITEMS = [
  {
    question: "What documents do I need for my first visit?",
    answer:
      "For your first visit, please bring a valid government-issued photo ID (Aadhaar/PAN), any previous medical records or prescriptions, insurance card (if applicable), and a list of current medications. New patients can also fill out the registration form on their phone via WhatsApp before arrival.",
  },
  {
    question: "Do you accept health insurance?",
    answer:
      "Yes, we accept all major health insurance policies including Star Health, ICICI Lombard, Bajaj Allianz, New India Assurance, and most corporate TPA policies. Please carry your insurance card and photo ID. Contact us on WhatsApp to verify your specific policy before your visit.",
  },
  {
    question: "How long does a consultation typically take?",
    answer:
      "A general consultation takes 30–45 minutes. First-time patients may require 45–60 minutes as Dr. Mehta likes to take a thorough medical history. Specialist consultations (cardiology) may take up to 60 minutes including diagnostic tests.",
  },
  {
    question: "Can I get an online prescription via WhatsApp?",
    answer:
      "Yes! Existing patients with a follow-up condition can request digital prescriptions via WhatsApp at +91 9426184860. Prescriptions are issued within 2–4 hours on weekdays. Please note that new symptoms require an in-person visit for proper diagnosis.",
  },
  {
    question: "What are the payment options available?",
    answer:
      "We accept all major payment methods: Cash, Credit/Debit Cards, UPI (GPay, PhonePe, Paytm), Net Banking, and Health Insurance. All digital payments are instant and a receipt is automatically sent to your WhatsApp.",
  },
  {
    question: "Is home visit available?",
    answer:
      "Yes, home visits are available for patients who are unable to travel due to illness or mobility issues. Home visits are charged at ₹1,499 within a 10km radius of the clinic. Call +91 9426184860 or message on WhatsApp to schedule. Emergency home visits are also available 24/7.",
  },
  {
    question: "How do I reschedule or cancel my appointment?",
    answer:
      "Appointments can be rescheduled or cancelled via WhatsApp or phone call at least 2 hours before the scheduled time. Simply message us with your confirmation number (DR-XXXX) and preferred new slot. Late cancellations (under 2 hours) may incur a ₹100 rescheduling fee.",
  },
  {
    question: "How soon will I get my lab test results?",
    answer:
      "Most routine tests (CBC, blood sugar, lipid profile) are available within 4–6 hours. Specialized tests may take 24–48 hours. All results are shared digitally via WhatsApp PDF. Critical values are communicated immediately by phone call.",
  },
];

export const TIME_SLOTS = {
  morning: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM"],
  afternoon: ["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"],
  evening: ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM"],
};

// Slots that are "unavailable" for demo purposes
export const UNAVAILABLE_SLOTS = ["9:30 AM", "11:00 AM", "2:30 PM", "4:00 PM", "6:00 PM"];

export const BOOKING_SERVICES = [
  {
    id: "general",
    title: "General Checkup",
    icon: "Stethoscope",
    price: "₹499",
    duration: "30 min",
    description: "Routine health examination",
  },
  {
    id: "specialist",
    title: "Specialist Consultation",
    icon: "Heart",
    price: "₹799",
    duration: "45 min",
    description: "Cardiology & specialist care",
  },
  {
    id: "followup",
    title: "Follow-up Visit",
    icon: "Activity",
    price: "₹299",
    duration: "20 min",
    description: "Review of ongoing treatment",
  },
  {
    id: "lab",
    title: "Lab Tests",
    icon: "Microscope",
    price: "₹299+",
    duration: "Same day",
    description: "Diagnostic lab investigations",
  },
];
