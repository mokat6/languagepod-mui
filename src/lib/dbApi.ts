// lib/dbApi.ts
import { supabase } from "./supabaseClient";

export interface Video {
  id: number;
  title: string;
  description: string;
  fileName: string;
}

export const dbApi = {
  getAllVideos: async () => {
    const { data, error, status } = await supabase.from("video_table").select("*");
    if (error) throw error;
    return data || [];
  },
  getVideoById: async (id: string) => {
    const { data, error, status } = await supabase.from("video_table").select("*").eq("id", id).single();

    if (error) {
      if (error.code === "PGRST116") return null; // row not found
      throw error;
    }

    return data;
  },
};
