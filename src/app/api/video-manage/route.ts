import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

// get all
export async function GET() {
  const { data: videos, error } = await supabase
    .from("video_table")
    .select("*")
    .order("created_at", { ascending: false });

  return NextResponse.json(videos);
}

// create new video
type POSTProps = {
  title: string;
  url: string;
  description?: string;
};
export async function POST(request: Request) {
  console.log("POSTING!!!!!!");
  const body: POSTProps = await request.json();
  const { title, description, url } = body;

  if (!title || !url) {
    return NextResponse.json({ error: "Missing required fields: title or url" }, { status: 400 });
  }
  if (typeof body.title !== "string" || typeof body.url !== "string") {
    return new Response("Invalid request body", { status: 400 });
  }

  const { data, error } = await supabase
    .from("video_table")
    .insert([
      {
        title,
        description,
        url,
      },
    ])
    .select();

  console.log("DATA >>> ", data);

  if (error) return new Response(error.message, { status: 500 });

  return new Response(JSON.stringify(data), { status: 201 });
}
