import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

const r2Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
})

const BUCKET = process.env.CLOUDFLARE_R2_BUCKET_NAME!

export const ALLOWED_TYPES = {
  template: [
    'application/zip',
    'application/x-zip-compressed',
    'application/octet-stream',
  ],
  cover: ['image/webp', 'image/jpeg', 'image/png'],
}

export const MAX_SIZE_BYTES = {
  template: 100 * 1024 * 1024, // 100 MB
  cover: 5 * 1024 * 1024,       // 5 MB
}

export function validateUpload(
  type: 'template' | 'cover',
  contentType: string,
  size: number
): { valid: boolean; error?: string } {
  if (!ALLOWED_TYPES[type].includes(contentType)) {
    return {
      valid: false,
      error: `Invalid file type for ${type}. Allowed: ${ALLOWED_TYPES[type].join(', ')}`,
    }
  }
  if (size > MAX_SIZE_BYTES[type]) {
    return {
      valid: false,
      error: `File too large. Max ${MAX_SIZE_BYTES[type] / 1024 / 1024}MB for ${type}.`,
    }
  }
  return { valid: true }
}

export async function getUploadUrl(
  key: string,
  contentType: string,
  expiresIn = 300
): Promise<string> {
  return getSignedUrl(
    r2Client,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
    { expiresIn }
  )
}

export async function getDownloadUrl(
  key: string,
  expiresIn = 60
): Promise<string> {
  return getSignedUrl(
    r2Client,
    new GetObjectCommand({ Bucket: BUCKET, Key: key }),
    { expiresIn }
  )
}

export async function deleteObject(key: string): Promise<void> {
  await r2Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }))
}
