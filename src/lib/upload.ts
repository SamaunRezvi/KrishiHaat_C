// Uploads a photo to ImgBB and returns its public link.
export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("Photo upload is not set up. Paste an image link instead.");
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be under 5 MB");

  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.data?.url) throw new Error("Photo upload failed. Try again.");
  return json.data.url as string;
}
