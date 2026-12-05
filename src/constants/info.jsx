import { WhatsApp, Mail, Phone } from "../assets/icons/SocialNetIcons";

export const Info = [
  {
    id: 4,
    name: "+1 561 359 4933",
    description: "Direct phone number for dispatch, available 24/7.",
    link: "tel:+15613594933",
    logo: <Phone className="w-10 h-10" />,
  },
  {
    id: 5,
    name: "fidorides@gmail.com",
    description: "E-mail for reservations with at least 24h advance notice.",
    link: "mailto:fidorides@gmail.com",
    logo: <Mail className="w-10 h-10" />,
  },

  {
    id: 6,
    name: "+1 561 359 4933",
    description: "WhatsApp direct link for a conversation in real time.",
    link: "https://api.whatsapp.com/send/?phone=15613594933&text&type=phone_number&app_absent=0",
    logo: <WhatsApp className="w-10 h-10 bg-transparent" />,
  },
];
