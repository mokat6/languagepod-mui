import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Container, Link, Typography } from "@mui/material";
import { dbApi } from "@/lib/dbApi";
import NextLink from "next/link";

export default async function VideosPage() {
  console.log("Page running, server component, VideosPage. video list");
  const videos = await dbApi.getAllVideos();

  return (
    <Container>
      <Box sx={{ p: 4 }}>
        <Button href={"/video/upload"} component={NextLink} variant="contained">
          upload new
        </Button>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        {videos.map((video) => (
          <Card key={video.id} sx={{ maxWidth: 300, cursor: "pointer" }}>
            <Link href={`/video/${video.id}`} component={NextLink} sx={{ color: "text.secondary" }}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  sx={{ maxWidth: 300 }}
                  image={video.thumb_url || "/placeholder-thumb.webp"}
                  alt={video.title}
                />
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    {video.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {video.like_count}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Link>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
export const revalidate = 60;
