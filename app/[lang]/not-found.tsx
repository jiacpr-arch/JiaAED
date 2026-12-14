import type { Metadata } from "next";
import { NotFoundContent } from "@/app/components/NotFoundContent";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const { common } = await getDictionary();
  return { title: common.notFound.title };
}

// notFound() thrown from a page inside app/[lang] (e.g. an unknown article slug).
export default function NotFound() {
  return <NotFoundContent />;
}
