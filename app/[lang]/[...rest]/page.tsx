import { notFound } from "next/navigation";

/** Any unknown URL inside a language renders that language's themed 404. */
export default function CatchAll() {
  notFound();
}
