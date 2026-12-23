import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

const SECTIONS = [
  {
    heading: "What we collect",
    body: [
      "When you register we store your name, email address, phone number, district and, if you add them, your delivery or farm address, farm name and profile photo. Passwords are stored only as a secure hash.",
      "When you place a pre-order we store the batch, the kg ordered, the delivery details you enter and the payment result.",
    ],
  },
  {
    heading: "Signing in with Google",
    body: [
      "If you choose Google login, Google shares your name, email address and profile picture with us. We use them only to create and run your KrishiHaat account. We do not read your Gmail, contacts, files or any other Google data.",
    ],
  },
  {
    heading: "Payments",
    body: [
      "Payments are handled by SSLCommerz. Your card or mobile banking details are entered on the SSLCommerz page and never reach our servers. We keep the transaction ID, amount, payment method and status so you can see your payment history.",
    ],
  },
  {
    heading: "Photos and the AI assistant",
    body: [
      "Profile photos you upload are stored with ImgBB, an image hosting service, and the link is saved on your profile.",
      "Questions you send to the Harvest Assistant and the AI writing tools are sent to Google Gemini together with public batch details so it can answer. Do not include personal or payment information in those questions.",
    ],
  },
  {
    heading: "Who can see your data",
    body: [
      "An operator sees the name, phone number, district and delivery address of buyers who ordered from their own batches, so they can deliver. Admins can see accounts, batches and transactions to run the platform. We do not sell your data or share it for advertising.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "We use a session cookie to keep you signed in and save your theme and language choice in your browser. We do not use advertising or tracking cookies.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can update your name, photo, phone, district and address from your profile at any time. To delete your account and its data, email us from the address on your account.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="24 December 2026"
      intro="KrishiHaat connects verified farmer groups with buyers who pre-order the harvest. This page explains what information we keep, why we keep it and who can see it."
      sections={SECTIONS}
    />
  );
}
