import Link from "next/link";
import { Plus } from "lucide-react";

export default function DocsIndexPage() {
    return (
        <div className="max-w-3xl mx-auto py-12 text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Welcome to the Help Center</h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">
                Select a document from the sidebar or create a new one to get started.
            </p>
            <Link
                href="/docs/new"
                className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
                <Plus className="mr-2 h-5 w-5" />
                Create New Doc
            </Link>
        </div>
    );
}
