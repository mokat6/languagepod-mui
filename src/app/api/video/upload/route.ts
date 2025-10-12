import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { supabase } from "@/lib/supabaseClient"; // make sure the path is correct
import { bucketMusicVideos } from "@/lib/googleStorage";

export const POST = async (req: NextRequest) => {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const title = formData.get("title") as string | null;
    const description = formData.get("description") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const randomFileName = `${uuidv4()}.mp4`;
    const fileName = `videos/${randomFileName}`;
    const fileUrl = bucketMusicVideos.getPublicUrl(fileName);

    const fileUpload = bucketMusicVideos.bucket.file(fileName);

    // send off to GCS
    await fileUpload.save(buffer, {
      contentType: file.type,
      resumable: false, // optional, simple upload
      metadata: {
        metadata: { originalName: file.name },
      },
    });

    // Insert record into Supabase
    const { data, error } = await supabase
      .from("video_table")
      .insert([
        {
          title,
          description,
          url: fileUrl,
        },
      ])
      .select(); // optional, returns the inserted row(s)

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Failed to save to DB" }, { status: 500 });
    }

    console.log(`File uploaded to GCS: ${fileName}`);
    return NextResponse.json({ message: "File uploaded and saved to DB", video: data[0] });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed", details: err }, { status: 500 });
  }
};
