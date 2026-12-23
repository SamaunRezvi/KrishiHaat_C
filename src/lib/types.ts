export type Role = "user" | "operator" | "admin";
export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";
export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "refund_pending";

export interface Crop {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description?: string;
  isActive: boolean;
}

export interface Batch {
  _id: string;
  cropId: string;
  cropName: string;
  category: string;
  title: string;
  titleBn?: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  farmRating?: { average: number; count: number };
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
}

export interface Order {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  operatorEmail: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  tranId: string;
  rating?: number;
  review?: string;
  createdAt: string;
}

export interface Payment {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  valId?: string;
  amount: number;
  status: "VALID" | "FAILED" | "CANCELLED";
  cardType?: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  createdAt: string;
}

export interface AppUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt: string;
}

export interface BatchPage {
  batches: Batch[];
  total: number;
  page: number;
  totalPages: number;
}
