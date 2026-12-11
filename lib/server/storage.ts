import "server-only";
import { PutObjectCommand, GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
import { requireEnv } from "@/lib/server/integrations";

const allowedTypes = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 15 * 1024 * 1024;

function client() {
  requireEnv("S3_ENDPOINT", "S3_REGION", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY");
  return new S3Client({
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === "true",
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID!, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY! },
  });
}

export async function createUploadUrl(userId: string, filename: string, contentType: string, size: number) {
  if (!allowedTypes.has(contentType)) throw new Error("Only PDF, JPEG, PNG, and WebP files are accepted");
  if (!Number.isFinite(size) || size < 1 || size > MAX_BYTES) throw new Error("File must be 15 MB or smaller");
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
  const key = `clients/${userId}/${new Date().toISOString().slice(0, 10)}/${randomUUID()}-${safeName}`;
  const url = await getSignedUrl(client(), new PutObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key, ContentType: contentType, ContentLength: size }), { expiresIn: 300 });
  return { key, url, expiresIn: 300 };
}

export async function createDownloadUrl(key: string) {
  if (!key.startsWith("clients/")) throw new Error("Invalid storage key");
  return getSignedUrl(client(), new GetObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key }), { expiresIn: 300 });
}
