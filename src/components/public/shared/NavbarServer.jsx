import { getCurrentUser } from "@/lib/authServer";
import Navbar from "@/components/public/shared/Navbar";

export default async function NavbarServer() {
  const user = await getCurrentUser();
  return <Navbar user={user} />;
}
