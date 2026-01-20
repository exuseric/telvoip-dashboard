import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DropdownFilters() {
  return (
    <Select>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Show All" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="draft">Draft</SelectItem>
          <SelectItem value="paid">Paid</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
