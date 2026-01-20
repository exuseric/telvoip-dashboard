import { Button } from "@/components/ui/button";
import { CircleIcon, CopyIcon, Edit2Icon } from "lucide-react";
import Link from "next/link";

export default function PublicNote() {
  return (
    <div className="card">
      <header className="flex flex-row items-baseline justify-between">
        <h2 className="flex flex-row items-center justify-start gap-1">
          <CircleIcon className="text-primary size-4" />
          <span>
            <span className="text-gray-400">quickpay.to/</span>
            <span className="font-medium">publicnote</span>
          </span>
        </h2>

        <div className="actions flex flex-row items-center justify-end gap-2 text-primary">
          <Button variant="ghost" size="icon">
            <Edit2Icon className="size-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <CopyIcon className="size-4" />
          </Button>
        </div>
      </header>
      <div className="p-4 bg-primary-elevated-1 flex flex-col items-start justify-start gap-1 mt-2 rounded-md">
        <p className="text-sm text-gray-600">
          Quickpay let&apos;s you receive payments on the fly. You can generate invoice or share the payment link to
          request the payment
        </p>
        <Link href="#" className="font-medium text-primary uppercase">
          Learn More
        </Link>
      </div>
    </div>
  );
}
