import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
    title: "404 — Page Not Found | Muhammad Awais",
    description: "This page could not be found. Return home or browse selected portfolio projects by Muhammad Awais.",
};

export default function FourOhFourPage() {
    return <NotFoundView />;
}
