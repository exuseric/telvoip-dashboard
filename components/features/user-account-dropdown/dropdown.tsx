import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import UserAvatar from "./components/user-avatar";
import NotificationPanelTrigger from "./components/notification-panel-trigger";

export function UserAccountDropdown() {
  return (
    <div className="actions flex flex-row items-center justify-start gap-x-4">
      <NotificationPanelTrigger />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <UserAvatar />
        </DropdownMenuTrigger>
      </DropdownMenu>
    </div>
  );
}
