import { Storage } from "@google-cloud/storage";

const storage = new Storage({
  projectId: process.env.GOOGLE_PROJECT_ID,
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  },
});

const bucketFactory = (bucketName: string) => {
  const bucket = storage.bucket(bucketName);
  return {
    bucketName,
    bucket,
    getPublicUrl: (fileName: string) => `https://storage.googleapis.com/${bucketName}/${fileName}`,
  };
};

const bucketMusicVideos = bucketFactory("timeandtime");

export { storage, bucketMusicVideos };
