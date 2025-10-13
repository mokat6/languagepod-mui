// import clientPromise from "@/lib/mongodb";
// import { NextResponse } from "next/server";

// TODO: this api route is probably not needed, server action exists

// export async function POST(req: Request) {
//   const { email } = await req.json();
//   if (!email) {
//     return NextResponse.json({ error: "Email required" }, { status: 400 });
//   }

//   try {
//     const client = await clientPromise;
//     const db = client.db(process.env.MONGODB_DB);
//     const collection = db.collection("subscribers");

//     await collection.insertOne({ email, createdAt: new Date() });

//     return NextResponse.json({ message: "Subscribed successfully!" });
//   } catch (e) {
//     console.error(e);
//     return NextResponse.json({ error: "Database error" }, { status: 500 });
//   }
// }
