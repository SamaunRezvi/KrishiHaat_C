// Bangla names for the fixed lists the site uses. Values stored in the database stay in English.
export const DISTRICTS_BN: Record<string, string> = {
  Bagerhat: "বাগেরহাট", Bandarban: "বান্দরবান", Barguna: "বরগুনা", Barishal: "বরিশাল", Bhola: "ভোলা",
  Bogura: "বগুড়া", Brahmanbaria: "ব্রাহ্মণবাড়িয়া", Chandpur: "চাঁদপুর", Chapainawabganj: "চাঁপাইনবাবগঞ্জ",
  Chattogram: "চট্টগ্রাম", Chuadanga: "চুয়াডাঙ্গা", "Cox's Bazar": "কক্সবাজার", Cumilla: "কুমিল্লা", Dhaka: "ঢাকা",
  Dinajpur: "দিনাজপুর", Faridpur: "ফরিদপুর", Feni: "ফেনী", Gaibandha: "গাইবান্ধা", Gazipur: "গাজীপুর",
  Gopalganj: "গোপালগঞ্জ", Habiganj: "হবিগঞ্জ", Jamalpur: "জামালপুর", Jashore: "যশোর", Jhalokati: "ঝালকাঠি",
  Jhenaidah: "ঝিনাইদহ", Joypurhat: "জয়পুরহাট", Khagrachari: "খাগড়াছড়ি", Khulna: "খুলনা", Kishoreganj: "কিশোরগঞ্জ",
  Kurigram: "কুড়িগ্রাম", Kushtia: "কুষ্টিয়া", Lakshmipur: "লক্ষ্মীপুর", Lalmonirhat: "লালমনিরহাট", Madaripur: "মাদারীপুর",
  Magura: "মাগুরা", Manikganj: "মানিকগঞ্জ", Meherpur: "মেহেরপুর", Moulvibazar: "মৌলভীবাজার", Munshiganj: "মুন্সীগঞ্জ",
  Mymensingh: "ময়মনসিংহ", Naogaon: "নওগাঁ", Narail: "নড়াইল", Narayanganj: "নারায়ণগঞ্জ", Narsingdi: "নরসিংদী",
  Natore: "নাটোর", Netrokona: "নেত্রকোণা", Nilphamari: "নীলফামারী", Noakhali: "নোয়াখালী", Pabna: "পাবনা",
  Panchagarh: "পঞ্চগড়", Patuakhali: "পটুয়াখালী", Pirojpur: "পিরোজপুর", Rajbari: "রাজবাড়ী", Rajshahi: "রাজশাহী",
  Rangamati: "রাঙ্গামাটি", Rangpur: "রংপুর", Satkhira: "সাতক্ষীরা", Shariatpur: "শরীয়তপুর", Sherpur: "শেরপুর",
  Sirajganj: "সিরাজগঞ্জ", Sunamganj: "সুনামগঞ্জ", Sylhet: "সিলেট", Tangail: "টাঙ্গাইল", Thakurgaon: "ঠাকুরগাঁও",
};

export const CROPS_BN: Record<string, string> = {
  "Himsagar Mango": "হিমসাগর আম",
  Lychee: "লিচু",
  "Chinigura Rice": "চিনিগুঁড়া চাল",
  "Sundarbans Honey": "সুন্দরবনের মধু",
  Hilsa: "ইলিশ",
  "Green Chilli": "কাঁচা মরিচ",
  Brinjal: "বেগুন",
  Guava: "পেয়ারা",
};

export const CATEGORIES_BN: Record<string, string> = {
  Fruit: "ফল",
  Vegetable: "সবজি",
  "Rice & Grain": "চাল ও শস্য",
  Fish: "মাছ",
  "Honey & Dairy": "মধু ও দুগ্ধ",
  Spice: "মসলা",
};

export const MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const bnDigits = (v: string | number) => String(v).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

// "May to July" becomes "মে থেকে জুলাই".
export function seasonBn(season: string) {
  let s = season;
  MONTHS_EN.forEach((m, i) => (s = s.replace(new RegExp(`\\b${m}\\b`, "g"), MONTHS_BN[i])));
  return s.replace(/\bto\b/g, "থেকে");
}
