import { HomeTransition } from "@/components/sections/HomeTransition/HomeTransition";
import { Work } from "@/components/sections/Work/Work";
import { Customers } from "@/components/sections/Customers/Customers";

export default function Home() {
  return (
    <main>
      <HomeTransition />
      <Work />
      <Customers />
    </main>
  );
}
