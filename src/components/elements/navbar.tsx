import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <div className="flex">
      <a href="/" className="">
        <img src="@/assets/tonci.png" />
      </a>
      <div className="flex">
        <Button>projekti</Button>
        <Button>glazba</Button>
        <Button>o meni</Button>
      </div>
    </div>
  );
}
