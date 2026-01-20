import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { BellIcon } from "lucide-react";

export default function Payments() {
  return (
    <section className="px-8">
      <header className="flex flex-row justify-between h-16 shrink-0 items-center gap-2">
        <h2 className="text-lg font-medium">Payments</h2>

        <div className="actions flex flex-row items-center justify-start gap-x-4">
          <Button variant="secondary">
            <BellIcon />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">
                <Avatar>
                  <AvatarImage src="" alt="John Doe" />
                  <AvatarFallback className="text-primary">JD</AvatarFallback>
                </Avatar>
                <span>Johnathan Doe</span>
              </Button>
            </DropdownMenuTrigger>
          </DropdownMenu>
        </div>
      </header>
    </section>
  );
}
