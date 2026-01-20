import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function UserAvatar() {
  return (
    <Button variant="secondary">
      <Avatar>
        <AvatarImage src="" alt="John Doe" />
        <AvatarFallback className="text-primary">JD</AvatarFallback>
      </Avatar>
      <span>Johnathan Doe</span>
    </Button>
  );
}
