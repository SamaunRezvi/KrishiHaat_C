// Creates the demo accounts through BetterAuth so passwords are hashed the normal way.
// Run once with: npm run seed   (then run the server seed for crops, batches and orders)
import { auth } from "../src/lib/auth";
import { db, mongoClient } from "../src/lib/mongo";

interface Demo {
  name: string;
  email: string;
  password: string;
  role: "user" | "operator" | "admin";
  isVerified?: boolean;
  phone: string;
  district: string;
  address: string;
  farmName?: string;
}

// The admin password never lives in the repository: it comes from SEED_ADMIN_PASSWORD.
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "";

const DEMO: Demo[] = [
  { name: "Platform Admin", email: "admin@krishihaat.com", password: ADMIN_PASSWORD, role: "admin", phone: "01711000001", district: "Dhaka", address: "House 24, Road 7, Dhanmondi" },
  { name: "Abdul Karim", email: "karim@krishihaat.com", password: "Karim@123", role: "operator", isVerified: true, phone: "01711000002", district: "Rajshahi", address: "Godagari, Rajshahi", farmName: "Barind Mango Growers" },
  { name: "Rahima Begum", email: "rahima@krishihaat.com", password: "Rahima@123", role: "operator", isVerified: true, phone: "01711000003", district: "Khulna", address: "Koyra, Khulna", farmName: "Sundarbans Honey Collective" },
  { name: "Matin Uddin", email: "matin@krishihaat.com", password: "Matin@123", role: "operator", isVerified: false, phone: "01711000004", district: "Dinajpur", address: "Birampur, Dinajpur", farmName: "Matin Agro Farm" },
  { name: "Nusrat Jahan", email: "buyer@krishihaat.com", password: "Buyer@123", role: "user", phone: "01711000005", district: "Dhaka", address: "Flat 4B, Road 12, Banani" },
  { name: "Tanvir Hasan", email: "buyer2@krishihaat.com", password: "Buyer@123", role: "user", phone: "01711000006", district: "Chattogram", address: "House 9, GEC Circle" },
];

async function main() {
  const users = db.collection("user");
  for (const d of DEMO) {
    const exists = await users.findOne({ email: d.email });
    if (!exists && !d.password) {
      console.log(`skipped ${d.role}: ${d.email} (set SEED_ADMIN_PASSWORD to create it)`);
      continue;
    }
    if (!exists) {
      await auth.api.signUpEmail({ body: { name: d.name, email: d.email, password: d.password } });
    }
    // The sign up hook forces role "user", so the real role is set directly here.
    await users.updateOne(
      { email: d.email },
      { $set: { role: d.role, isVerified: Boolean(d.isVerified), phone: d.phone, district: d.district, address: d.address, ...(d.farmName ? { farmName: d.farmName } : {}) } },
    );
    console.log(`${exists ? "updated" : "created"} ${d.role}: ${d.email}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => mongoClient.close());
