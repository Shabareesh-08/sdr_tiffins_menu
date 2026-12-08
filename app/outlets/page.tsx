import type { Metadata } from "next";
import { OutletsView } from "@/components/OutletsView";

export const metadata: Metadata = {
  title: "Our Outlets & Varieties | Sahadeva Reddy Sweets, Snacks & Tiffins",
  description:
    "Find Sahadeva Reddy Sweets, Snacks & Tiffins outlets in Gaddiannaram and Dilsukhnagar, Hyderabad — addresses, opening hours, varieties, phone numbers, and directions.",
};

export default function OutletsPage() {
  return <OutletsView />;
}
