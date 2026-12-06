import type { Metadata } from "next";
import NotFoundView from "@/components/experience/NotFoundView";

export const metadata: Metadata = {
  title: "404 — Process not found",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundView />;
}
