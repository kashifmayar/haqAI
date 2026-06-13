import { getAllRecords, getAllCategories } from "@/lib/rag";
import { LibraryView } from "@/components/library-view";

export default function LibraryPage() {
  const records = getAllRecords();
  const categories = getAllCategories();

  return <LibraryView initialRecords={records} initialCategories={categories} />;
}
