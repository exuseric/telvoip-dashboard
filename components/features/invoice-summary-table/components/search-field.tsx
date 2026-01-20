import { SearchIcon } from "lucide-react";

export default function SearchField() {
  return (
    <div className="relative isolate w-full">
      <SearchIcon aria-hidden className="size-4 text-neutral-500 absolute inset-y-1/2 -translate-y-1/2 left-2" />
      <input
        type="search"
        required
        placeholder="Search an invoice"
        className="pl-8 pr-2 py-1 w-full border border-input"
      />
    </div>
  );
}
