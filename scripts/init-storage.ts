import { CreateBucketCommand, HeadBucketCommand, S3Client } from "@aws-sdk/client-s3";

const required = ["S3_ENDPOINT", "S3_REGION", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"] as const;
for (const name of required) if (!process.env[name]) throw new Error(`${name} is required`);

const client = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION,
  forcePathStyle: process.env.S3_FORCE_PATH_STYLE === "true",
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID!, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY! },
});

async function main() {
  try {
    await client.send(new HeadBucketCommand({ Bucket: process.env.S3_BUCKET }));
    console.log(`Private bucket ${process.env.S3_BUCKET} already exists.`);
  } catch {
    await client.send(new CreateBucketCommand({ Bucket: process.env.S3_BUCKET }));
    console.log(`Created private bucket ${process.env.S3_BUCKET}.`);
  }
}

void main();
