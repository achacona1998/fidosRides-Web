import fleetCar from "../assets/img/new/fleet-regular-car.jpg";
import fleetVan from "../assets/img/new/fleet-medical-van.jpg";
import fleetAmbulance from "../assets/img/new/fleet-nemt-ambulance.jpg";
import fleetBus from "../assets/img/new/fleet-transport-bus.jpg";

export const contact = {
  phone: "+1 561 359 4933",
  phoneHref: "tel:+15613594933",
  whatsapp:
    "https://api.whatsapp.com/send/?phone=15613594933&text&type=phone_number&app_absent=0",
  email: "fidorides@gmail.com",
  emailHref: "mailto:fidorides@gmail.com",
};

export const trustStats = [
  { id: 1, label: "24/7 Dispatch", hint: "Call any time" },
  { id: 2, label: "6 Levels of Service", hint: "Ambulatory to stretcher" },
  { id: 3, label: "South Florida", hint: "Full coverage area" },
];

export const steps = [
  {
    id: 1,
    title: "Call, WhatsApp or email",
    description: "Reach our dispatch team 24/7 by phone, WhatsApp or email.",
  },
  {
    id: 2,
    title: "We match your level of service",
    description:
      "We pick the right vehicle and level of service (LOS) for the rider.",
  },
  {
    id: 3,
    title: "We get you there, safely",
    description:
      "A trained team handles the transfer door-to-door, pickup to destination.",
  },
];

export const fleet = [
  {
    id: 1,
    name: "Regular Cars",
    description: "Comfortable cars for ambulatory riders.",
    img: fleetCar,
  },
  {
    id: 2,
    name: "Medical Vans",
    description: "Equipped vans for door-to-door and wheelchair riders.",
    img: fleetVan,
  },
  {
    id: 3,
    name: "NEMT Ambulances",
    description: "Non-emergency ambulances for stretcher service.",
    img: fleetAmbulance,
  },
  {
    id: 4,
    name: "Transport Bus",
    description: "Multi-passenger transport for group trips.",
    img: fleetBus,
  },
];

export const whyUs = [
  {
    id: 1,
    title: "Trained staff",
    description: "Drivers prepared to assist riders at every level of care.",
  },
  {
    id: 2,
    title: "Specialized equipment",
    description:
      "Wheelchair lifts, stretchers and stairchairs for safe transfers.",
  },
  {
    id: 3,
    title: "Available 24/7",
    description: "Dispatch is on call around the clock, every day.",
  },
  {
    id: 4,
    title: "Every level of care",
    description: "From ambulatory riders to bariatric stretcher transport.",
  },
];

export const faq = [
  {
    id: 1,
    question: "What is NEMT?",
    answer:
      "Non-Emergency Medical Transport: safe transport for people who need assistance getting to medical appointments but do not require emergency care.",
  },
  {
    id: 2,
    question: "Do you cover my area?",
    answer:
      "We cover all of South Florida. If you are outside our main coverage area, contact us and we will help you find a solution.",
  },
  {
    id: 3,
    question: "How do I book a ride?",
    answer:
      "Call or message us on WhatsApp any time (24/7), or email us with at least 24 hours' notice for reservations.",
  },
  {
    id: 4,
    question: "Do you provide wheelchair or stretcher transport?",
    answer:
      "Yes. We offer wheelchair (WCH), stretcher (STR) and stairchair (STC) transport, including bariatric variants.",
  },
];
