import { NotFoundContent } from "@/app/components/NotFoundContent";

// notFound() thrown from a page inside app/[lang] (e.g. an unknown article slug).
export default function NotFound() {
  return <NotFoundContent />;
}
