import { titleCase } from "./format";
import type { Order } from "./types";

const bdt = (n: number) => `BDT ${Math.round(n).toLocaleString("en-US")}`;
const date = (d: string | Date) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// Built in the browser and loaded on demand, so it adds nothing to the first page load.
export async function downloadInvoice(order: Order) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const left = 48;
  let y = 64;

  doc.setFillColor(37, 106, 66);
  doc.rect(0, 0, 595, 96, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("times", "bold");
  doc.setFontSize(24);
  doc.text("KrishiHaat", left, 58);
  doc.setFontSize(11);
  doc.setFont("times", "normal");
  doc.text("Payment invoice", 595 - left, 58, { align: "right" });

  doc.setTextColor(29, 42, 33);
  y = 140;
  doc.setFontSize(10);
  const meta: [string, string][] = [
    ["Invoice for", order.buyerName],
    ["Email", order.buyerEmail],
    ["Phone", order.buyerPhone],
    ["Delivery", `${order.deliveryAddress}, ${order.deliveryDistrict}`],
    ["Transaction ID", order.tranId],
    ["Order date", date(order.createdAt)],
    ["Sold by", order.farmName],
  ];
  for (const [k, v] of meta) {
    doc.setFont("times", "bold");
    doc.text(k, left, y);
    doc.setFont("times", "normal");
    doc.text(doc.splitTextToSize(v, 360), left + 120, y);
    y += 20;
  }

  y += 16;
  doc.setFillColor(238, 246, 240);
  doc.rect(left, y, 499, 26, "F");
  doc.setFont("times", "bold");
  doc.text("Item", left + 10, y + 17);
  doc.text("Kg", 330, y + 17, { align: "right" });
  doc.text("Price/kg", 430, y + 17, { align: "right" });
  doc.text("Amount", 535, y + 17, { align: "right" });

  y += 46;
  doc.setFont("times", "normal");
  doc.text(doc.splitTextToSize(titleCase(order.batchTitle), 230), left + 10, y);
  doc.text(String(order.quantityKg), 330, y, { align: "right" });
  doc.text(bdt(order.pricePerKg), 430, y, { align: "right" });
  doc.text(bdt(order.quantityKg * order.pricePerKg), 535, y, { align: "right" });

  y += 34;
  doc.text("Delivery charge", left + 10, y);
  doc.text(bdt(order.deliveryCharge), 535, y, { align: "right" });

  y += 18;
  doc.setDrawColor(229, 223, 208);
  doc.line(left, y, 547, y);
  y += 24;
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  doc.text("Total paid", left + 10, y);
  doc.text(bdt(order.totalAmount), 535, y, { align: "right" });

  doc.setFontSize(9);
  doc.setFont("times", "normal");
  doc.setTextColor(95, 107, 98);
  doc.text(`Harvest date: ${date(order.harvestDate)}. Payment status: ${order.paymentStatus.replace("_", " ")}.`, left, y + 40);
  doc.text("Thank you for buying straight from the farmer.", left, y + 56);

  doc.save(`krishihaat-invoice-${order.tranId}.pdf`);
}
