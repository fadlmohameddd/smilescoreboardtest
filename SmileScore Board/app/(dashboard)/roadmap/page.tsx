import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function RoadmapPage() {
    const supabase = createClient();

    // Fetch only Planned and In Progress items
    const { data: requests } = await supabase
        .from("requests")
        .select(`*, products(name)`)
        .in("status", ["Planned", "In Progress"])
        .order("priority", { ascending: false }); // High priority first? Or created_at? Let's do priority.

    // Group by Product
    const groupedRequests = requests?.reduce((acc, req) => {
        const productName = req.products?.name || "Unknown Product";
        if (!acc[productName]) acc[productName] = [];
        acc[productName].push(req);
        return acc;
    }, {} as Record<string, typeof requests>);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Roadmap</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    What's coming next.
                </p>
            </div>

            <div className="space-y-12">
                {!groupedRequests || Object.keys(groupedRequests).length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-zinc-900 rounded-xl border border-dashed border-gray-300 dark:border-zinc-800">
                        <p className="text-gray-500">No items on the roadmap yet. Move requests to 'Planned' or 'In Progress'.</p>
                    </div>
                ) : (
                    Object.entries(groupedRequests).map(([productName, productRequests]) => (
                        <div key={productName}>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                {productName}
                                <span className="ml-3 px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-xs font-medium text-gray-600 dark:text-gray-400">
                                    {productRequests.length}
                                </span>
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Planned Column */}
                                <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-xl p-4 border border-gray-100 dark:border-zinc-800">
                                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-1">Planned</h3>
                                    <div className="space-y-3">
                                        {productRequests
                                            .filter((r) => r.status === "Planned")
                                            .map((req) => (
                                                <Link
                                                    key={req.id}
                                                    href={`/requests/${req.id}`}
                                                    className="block bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                                                >
                                                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{req.title}</h4>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${req.priority === 'High' ? 'bg-red-500' : req.priority === 'Medium' ? 'bg-yellow-500' : 'bg-gray-300'}`}></span>
                                                        <span className="text-xs text-gray-500">{req.priority}</span>
                                                    </div>
                                                </Link>
                                            ))}
                                        {productRequests.filter((r) => r.status === "Planned").length === 0 && (
                                            <p className="text-xs text-gray-400 italic px-1">Nothing planned.</p>
                                        )}
                                    </div>
                                </div>

                                {/* In Progress Column */}
                                <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-900/20">
                                    <h3 className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-4 px-1">In Progress</h3>
                                    <div className="space-y-3">
                                        {productRequests
                                            .filter((r) => r.status === "In Progress")
                                            .map((req) => (
                                                <Link
                                                    key={req.id}
                                                    href={`/requests/${req.id}`}
                                                    className="block bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                                                >
                                                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{req.title}</h4>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${req.priority === 'High' ? 'bg-red-500' : req.priority === 'Medium' ? 'bg-yellow-500' : 'bg-gray-300'}`}></span>
                                                        <span className="text-xs text-gray-500">{req.priority}</span>
                                                    </div>
                                                </Link>
                                            ))}
                                        {productRequests.filter((r) => r.status === "In Progress").length === 0 && (
                                            <p className="text-xs text-gray-400 italic px-1">Nothing in progress.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
