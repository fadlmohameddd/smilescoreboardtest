import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Edit, Globe, Lock } from "lucide-react";

export default async function DocPage({ params }: { params: { slug: string } }) {
    const supabase = createClient();
    const { data: doc } = await supabase
        .from("docs")
        .select("*, products(name)")
        .eq("slug", params.slug)
        .single();

    if (!doc) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <span>{doc.products?.name || "General"}</span>
                    <span>/</span>
                    <span>{doc.category}</span>
                    {doc.visibility === 'public' ? (
                        <span className="flex items-center gap-1 text-green-600 text-xs bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full"><Globe className="w-3 h-3" /> Public</span>
                    ) : (
                        <span className="flex items-center gap-1 text-gray-600 text-xs bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full"><Lock className="w-3 h-3" /> Internal</span>
                    )}
                </div>

                {/* Logic for Edit Button would go here - for now just a placeholder or link to an edit page if we built it */}
                <button className="text-sm text-blue-600 hover:underline flex items-center">
                    <Edit className="w-4 h-4 mr-1" /> Edit
                </button>
            </div>

            <article className="prose dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-a:text-blue-600 hover:prose-a:underline">
                <h1 className="mb-8">{doc.title}</h1>
                {/* In a real app, use a markdown renderer like react-markdown here */}
                <div className="whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-300 leading-relaxed">
                    {doc.content}
                </div>
            </article>
        </div>
    );
}
