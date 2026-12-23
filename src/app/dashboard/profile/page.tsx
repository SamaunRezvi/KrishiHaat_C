"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import PasswordCard from "@/components/dashboard/PasswordCard";
import PageHeader from "@/components/dashboard/PageHeader";
import { Avatar } from "@/components/Navbar";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { api, errorMessage } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";

export default function ProfilePage() {
  const { user, role, loading, refetch } = useCurrentUser();
  const [image, setImage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (loading || !user) return <Skeleton className="h-96 max-w-3xl" />;
  const photo = image ?? user.image ?? "";

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      setImage(await uploadImage(file));
      toast.success("Photo uploaded. Save the profile to keep it.");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const found: Record<string, string> = {};
    if (v("name").length < 2) found.name = "Enter your name";
    if (v("phone") && !/^(\+?88)?01[3-9]\d{8}$/.test(v("phone").replace(/[\s-]/g, ""))) found.phone = "Enter a valid mobile number";
    if (role === "operator" && v("farmName").length < 2) found.farmName = "Enter your farm or group name";
    if (v("image") && !/^https?:\/\//.test(v("image"))) found.image = "Use a full link starting with http";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await api("/users/me", {
        method: "PATCH",
        auth: true,
        body: { name: v("name"), image: image ?? v("image"), phone: v("phone"), district: v("district"), address: v("address"), ...(role === "operator" ? { farmName: v("farmName") } : {}) },
      });
      await refetch();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="My profile" subtitle="Your details appear in the navbar and on your orders." />
      <form onSubmit={submit} className="card max-w-3xl p-5 sm:p-7" noValidate>
        <div className="flex items-center gap-5">
          <span className="block h-20 w-20 overflow-hidden rounded-full border-2 border-forest-500"><Avatar name={user.name} image={photo} /></span>
          <label className="btn-outline cursor-pointer">
            <ImagePlus className="h-4 w-4" /> {uploading ? "Uploading..." : "Upload photo"}
            <input type="file" accept="image/*" onChange={onFile} className="sr-only" disabled={uploading} />
          </label>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="p-email">Email</label>
            <input id="p-email" className="field" value={user.email} readOnly disabled />
          </div>
          <div>
            <label className="label" htmlFor="p-role">Role</label>
            <input id="p-role" className="field capitalize" value={role} readOnly disabled />
          </div>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" name="name" defaultValue={user.name} className="field" />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" defaultValue={user.phone || ""} className="field" />
            {errors.phone && <p className="error-text">{errors.phone}</p>}
          </div>
          <div>
            <label className="label" htmlFor="district">District</label>
            <select id="district" name="district" defaultValue={user.district || ""} className="field">
              <option value="">Select a district</option>
              {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          {role === "operator" && (
            <div>
              <label className="label" htmlFor="farmName">Farm / Group name</label>
              <input id="farmName" name="farmName" defaultValue={user.farmName || ""} className="field" />
              {errors.farmName && <p className="error-text">{errors.farmName}</p>}
            </div>
          )}
          <div className="sm:col-span-2">
            <label className="label" htmlFor="address">{role === "operator" ? "Farm address" : "Delivery address"}</label>
            <textarea id="address" name="address" rows={2} defaultValue={user.address || ""} className="field" />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="image">Photo link (optional)</label>
            <input id="image" name="image" defaultValue={user.image || ""} className="field" placeholder="https://..." />
            {errors.image && <p className="error-text">{errors.image}</p>}
          </div>
        </div>
        <button className="btn-primary mt-7" disabled={busy}>{busy ? "Saving..." : "Save profile"}</button>
      </form>
      <PasswordCard email={user.email} />
    </>
  );
}
