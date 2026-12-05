import { connection } from "next/server";
import HomePage from "../components/HomePage";

export default async function Page() {
  await connection();
  return <HomePage />;
}
