import { Button } from "@/components/ui/button";
import { BellIcon } from "lucide-react";
export default function NotificationPanelTrigger() {
  return (
    <Button variant="secondary">
      <BellIcon />
    </Button>
  );
}
