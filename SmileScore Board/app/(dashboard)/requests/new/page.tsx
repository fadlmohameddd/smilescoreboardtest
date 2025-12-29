import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NewRequestForm from "./form";

export default async function NewRequestPage() {
    const supabase = createClient();
    const { data: products } = await supabase.from("products").select("id, name").eq("active", true);

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/requests" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Requests
            </Link>

            <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-8">
                <h2 className="text-xl font-semibold leading-7 text-gray-900 dark:text-white">Create New Request</h2>
                <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                    Capture feedback, feature requests, or bugs.
                </p>

                <NewRequestForm products={products || []} />
            </div>
        </div>
    );
}
