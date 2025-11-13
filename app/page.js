import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    Hlo i am div
    <Button>Click Me</Button>
    <UserButton/>
   </div>
  );
}
