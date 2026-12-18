import { api } from "../api";

interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
}

export interface UploadedImage {
  publicId: string;
  url: string;
}

export async function uploadEmployeeImage(file: File): Promise<UploadedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Choose an image file");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be 5 MB or smaller");
  }

  const signature = await api<UploadSignature>("/employees/photo-signature", {
    method: "POST",
  });
  const data = new FormData();
  data.append("file", file);
  data.append("api_key", signature.apiKey);
  data.append("timestamp", String(signature.timestamp));
  data.append("folder", signature.folder);
  data.append("signature", signature.signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/image/upload`,
    { method: "POST", body: data },
  );
  const result = (await response.json().catch(() => ({}))) as {
    public_id?: string;
    secure_url?: string;
    error?: { message?: string };
  };
  if (!response.ok || !result.public_id || !result.secure_url) {
    throw new Error(result.error?.message || "Image upload failed");
  }

  return { publicId: result.public_id, url: result.secure_url };
}
