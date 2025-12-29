import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { ArrowLeft, Trash2, Calendar, Tag } from "lucide-react";
import { updateRequestStatus, updateRequestPriority, deleteRequest } from "@/app/actions/requests";
import { notFound } from "next/navigation";

export default async function RequestDetailPage({ params }: { params: { id: string } }) {
    const supabase = createClient();

    const { data: request } = await supabase
        .from("requests")
        .select(`*, products(name, slug), profiles(email)`)
        .eq("id", params.id)
        .single();

    if (!request) {
        notFound();
    }

    const updateStatus = async (formData: FormData) => {
        "use server";
        await updateRequestStatus(request.id, formData.get("status") as string);
    };

    const updatePriority = async (formData: FormData) => {
        "use server";
        await updateRequestPriority(request.id, formData.get("priority") as string);
    };

    const deleteReq = async () => {
        "use server";
        await deleteRequest(request.id);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <Link href="/requests" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Requests
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-8">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="inline-flex items-center rounded-md bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 ring-1 ring-inset ring-gray-500/10">
                                {request.products?.name}
                            </span>
                            <span className="text-gray-400 text-sm">•</span>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">
                                {new Date(request.created_at).toLocaleDateString()}
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            {request.title}
                        </h1>
                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                            <p className="whitespace-pre-wrap">{request.description}</p>
                        </div>
                    </div>

                    {/* AI Summary Placeholder */}
                    {/* <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-purple-900 dark:text-purple-300 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> AI Insight
                </h3>
                <p className="text-sm text-purple-800 dark:text-purple-400">
                     Future AI summary will go here.
                </p>
            </div> */}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-6">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Properties</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
                                <form action={updateStatus}>
                                    <select
                                        name="status"
                                        onChange={(e) => e.target.form?.requestSubmit()}
                                        defaultValue={request.status}
                                        className="block w-full rounded-md border-0 py-1.5 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 sm:text-sm sm:leading-6 px-3"
                                    >
                                        <option value="Inbox">Inbox</option>
                                        <option value="Reviewing">Reviewing</option>
                                        <option value="Planned">Planned</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Done">Done</option>
                                    </select>
                                </form>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Priority</label>
                                <form action={updatePriority}>
                                    <select
                                        name="priority"
                                        onChange={(e) => e.target.form?.requestSubmit()}
                                        defaultValue={request.priority}
                                        className="block w-full rounded-md border-0 py-1.5 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 sm:text-sm sm:leading-6 px-3"
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </form>
                            </div>

                            <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-400">
                                        {request.profiles?.email?.[0].toUpperCase()}
                                    </div>
                                    <span className="truncate">{request.profiles?.email}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-6">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Danger Zone</h3>
                        <form action={deleteReq}>
                            <button type="submit" className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/10 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
