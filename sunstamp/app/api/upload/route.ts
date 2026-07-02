import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import cloudinary from "@/lib/cloudinary";

// Cloudinary's Node SDK wants a stream, but the browser sends us a File.
// This helper bridges the two: pipe the file's bytes into an upload stream
// and resolve with Cloudinary's response once it's done.
function uploadBuffer(buffer: Buffer, fileName: string): Promise<{ secure_url: string }> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "sunstamp/permit-documents",
        public_id: fileName.replace(/\.[^/.]+$/, ""), // strip extension
        resource_type: "auto", // handles PDFs, images, etc.
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve(result as { secure_url: string });
      }
    );
    stream.end(buffer);
  });
}

export async function POST(req: NextRequest) {
  // Reject the request outright if the person isn't signed in — otherwise
  // anyone could hit this endpoint and burn through our Cloudinary quota.
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  // 10MB cap keeps costs predictable and matches what most AHJ portals
  // accept for a single plan-set PDF anyway.
  const MAX_SIZE = 10 * 1024 * 1024;
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "File too large (max 10MB)" },
      { status: 400 }
    );
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const result = await uploadBuffer(buffer, file.name);

    return NextResponse.json({ url: result.secure_url, fileName: file.name });
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
