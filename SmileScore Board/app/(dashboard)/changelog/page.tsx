import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Plus, Tag } from "lucide-react";

export default async function ChangelogPage() {
    const supabase = createClient();
    const { data: changelogs } = await supabase
        .from("changelogs")
        .select("*, products(name)")
        .order("release_date", { ascending: false });

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Changelog</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Product updates and release notes.
                    </p>
                </div>
                <Link
                    href="/changelog/new"
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg shadow-sm hover:bg-blue-700 transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Draft Release
                </Link>
            </div>

            <div className="relative border-l border-gray-200 dark:border-zinc-800 ml-3 space-y-12 pb-12">
                {!changelogs || changelogs.length === 0 ? (
                    <div className="pl-8">
                        <p className="text-gray-500 italic">No releases found.</p>
                    </div>
                ) : (
                    changelogs.map((item) => (
                        <div key={item.id} className="relative pl-8">
                            <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-white dark:border-zinc-950 bg-blue-600 ring-4 ring-white dark:ring-zinc-950"></span>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex items-center rounded-md bg-gray-100 dark:bg-zinc-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400">
                                        {new Date(item.release_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </span>
                                    {item.products && (
                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500">
                                            <Tag className="w-3 h-3" />
                                            {item.products.name}
                                        </span>
                                    )}
                                </div>
                                {item.visibility === 'internal' && (
                                    <span className="inline-flex items-center rounded-md bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-500 ring-1 ring-inset ring-yellow-600/20">Internal Only</span>
                                )}
                            </div>

                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{item.title}</h2>

                            <div className="prose dark:prose-invert max-w-none text-sm text-gray-600 dark:text-gray-300">
                                <p className="whitespace-pre-wrap">{item.summary}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
