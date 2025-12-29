import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Plus, FileText, ChevronRight } from "lucide-react";

export default async function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = createClient();
    const { data: docs } = await supabase
        .from("docs")
        .select("id, title, slug, category")
        .order("category", { ascending: true })
        .order("title", { ascending: true });

    // Group by Category
    const groupedDocs = docs?.reduce((acc, doc) => {
        const cat = doc.category || "General";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(doc);
        return acc;
    }, {} as Record<string, typeof docs>);

    return (
        <div className="flex h-[calc(100vh-theme(spacing.16))]">
            {/* Secondary Sidebar */}
            <div className="w-64 border-r border-gray-200 dark:border-zinc-800 pr-6 overflow-y-auto hidden md:block">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Documentation</h2>
                    <Link href="/docs/new" className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 hover:text-blue-600 transition-colors">
                        <Plus className="w-4 h-4" />
                    </Link>
                </div>

                <nav className="space-y-6">
                    {groupedDocs && Object.entries(groupedDocs).map(([category, items]) => (
                        <div key={category}>
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
                                {category}
                            </h3>
                            <ul className="space-y-1">
                                {items.map((doc) => (
                                    <li key={doc.id}>
                                        <Link
                                            href={`/docs/${doc.slug}`}
                                            className="group flex items-center px-2 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors"
                                        >
                                            <FileText className="mr-2 h-3.5 w-3.5 text-gray-400 group-hover:text-gray-500" />
                                            <span className="truncate">{doc.title}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    {(!groupedDocs || Object.keys(groupedDocs).length === 0) && (
                        <p className="text-sm text-gray-400 px-2">No docs yet.</p>
                    )}
                </nav>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 pl-0 md:pl-8 overflow-y-auto">
                {children}
            </div>
        </div>
    );
}
