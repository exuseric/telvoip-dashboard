import { UserAccountDropdown } from "@/components/features/user-account-dropdown";

export default function Payments() {
  return (
    <section className="px-8">
      <header className="flex flex-row justify-between h-16 shrink-0 items-center gap-2">
        <h2 className="text-lg font-medium">Payments</h2>

        <UserAccountDropdown />
      </header>
    </section>
  );
}
