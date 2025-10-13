import { dbApi } from "@/lib/dbApi";
import { notFound } from "next/navigation";

export default async function VideoPage({ params }: { params: Promise<{ id: string }> }) {
  console.log("Single video page component is running");
  const { id } = await params;
  console.log("id > ", id);
  const video = await dbApi.getVideoById(id);
  if (!video) notFound();

  return (
    <div style={{ padding: "24px" }}>
      <video width="100%" height="480" controls>
        <source src={video.url} type="video/mp4" />
      </video>

      <section style={{ marginTop: "24px" }}>
        <h1>{video.title}</h1>
        <h3>Description</h3>
        <p>{video.description}</p>
      </section>
    </div>
  );
}
