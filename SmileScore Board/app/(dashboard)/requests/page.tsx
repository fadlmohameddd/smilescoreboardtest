import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Plus, Filter } from "lucide-react";

export default async function RequestsPage({ searchParams }: { searchParams: { status?: string; product?: string } }) {
    const supabase = createClient();

    let query = supabase
        .from("requests")
        .select(`
      *,
      products (name, slug),
      profiles (email)
    `)
        .order("created_at", { ascending: false });

    if (searchParams.status) {
        query = query.eq("status", searchParams.status);
    }

    // Note: product filter needs product_id, if passed as name/slug we'd need to join. 
    // For simplicity, let's assume filtering in UI is usually by status first.

    const { data: requests, error } = await query;

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Inbox": return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
            case "Reviewing": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500";
            case "Planned": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "In Progress": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
            case "Done": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    const getPriorityColor = (priority: string) => {
        if (priority === 'High') return 'text-red-500';
        if (priority === 'Medium') return 'text-yellow-500';
        return 'text-gray-400';
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Requests</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Feedback, feature requests, and bugs.
                    </p>
                </div>
                <Link
                    href="/requests/new"
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Request
                </Link>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {['Inbox', 'Reviewing', 'Planned', 'In Progress', 'Done'].map(s => (
                    <Link key={s} href={`/requests?status=${s}`} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${searchParams.status === s ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-black dark:border-white' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 dark:bg-zinc-900 dark:text-gray-400 dark:border-zinc-800 dark:hover:border-zinc-700'}`}>
                        {s}
                    </Link>
                ))}
                {searchParams.status && (
                    <Link href="/requests" className="px-3 py-1.5 rounded-full text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white">
                        Clear
                    </Link>
                )}
            </div>

            <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl overflow-hidden">
                <ul role="list" className="divide-y divide-gray-100 dark:divide-zinc-800">
                    {!requests || requests.length === 0 ? (
                        <li className="p-12 text-center text-gray-500 dark:text-gray-400 text-sm">
                            No requests found.
                        </li>
                    ) : (
                        requests.map((request) => (
                            <li key={request.id} className="relative flex justify-between gap-x-6 px-4 py-5 hover:bg-gray-50 dark:hover:bg-zinc-800/50 sm:px-6 transition-colors">
                                <div className="flex min-w-0 gap-x-4">
                                    <div className="min-w-0 flex-auto">
                                        <p className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                                            <Link href={`/requests/${request.id}`}>
                                                <span className="absolute inset-x-0 -top-px bottom-0" />
                                                {request.title}
                                            </Link>
                                        </p>
                                        <div className="mt-1 flex text-xs leading-5 text-gray-500 dark:text-gray-500">
                                            {request.products && (
                                                <span className="relative z-10 mr-2 font-medium text-gray-600 dark:text-gray-400">
                                                    {Array.isArray(request.products) ? request.products[0]?.name : request.products?.name}
                                                </span>
                                            )}
                                            <span className="text-gray-400 dark:text-zinc-600 px-1">•</span>
                                            <span className="ml-1 truncate">Created by {request.profiles?.email || 'Unknown'}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-x-4">
                                    <div className="hidden sm:flex sm:flex-col sm:items-end">
                                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ring-gray-500/10 ${getStatusColor(request.status)}`}>
                                            {request.status}
                                        </span>
                                        <div className="mt-1 flex items-center gap-x-1.5 s text-xs leading-5 text-gray-500">
                                            <span className={getPriorityColor(request.priority)}>●</span> {request.priority} Priority
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    );
}
