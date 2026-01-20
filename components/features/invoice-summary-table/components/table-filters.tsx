import SearchField from "./search-field";
import DropdownFilters from "./dropdown-filters";

export default function TableFilters() {
  return (
    <div className="flex-row-between my-8 w-full gap-x-4">
      <SearchField />
      <DropdownFilters />
    </div>
  );
}
