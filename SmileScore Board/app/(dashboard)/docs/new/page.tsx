import { createClient } from "@/utils/supabase/server";
import { createDoc } from "@/app/actions/docs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewDocPage() {
    const supabase = createClient();
    const { data: products } = await supabase.from("products").select("id, name").eq("active", true);

    return (
        <div className="max-w-4xl mx-auto">
            <Link href="/docs" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Docs
            </Link>

            <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-8">
                <h2 className="text-xl font-semibold leading-7 text-gray-900 dark:text-white">Write New Documentation</h2>
                <form action={createDoc} className="mt-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                                Title
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    required
                                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                    placeholder="e.g. Getting Started"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="slug" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                                Slug (URL)
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="slug"
                                    id="slug"
                                    required
                                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                    placeholder="e.g. getting-started"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                                Category
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="category"
                                    id="category"
                                    list="categories"
                                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                    placeholder="e.g. APIs"
                                />
                                <datalist id="categories">
                                    <option value="General" />
                                    <option value="Getting Started" />
                                    <option value="API Reference" />
                                    <option value="Guides" />
                                </datalist>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="product_id" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                                Product (Optional)
                            </label>
                            <div className="mt-2">
                                <select
                                    id="product_id"
                                    name="product_id"
                                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                >
                                    <option value="">All Products</option>
                                    {products?.map((p) => (
                                        <option key={p.id} value={p.id}>{p.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="visibility" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                                Visibility
                            </label>
                            <div className="mt-2">
                                <select
                                    id="visibility"
                                    name="visibility"
                                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                >
                                    <option value="internal">Internal Only</option>
                                    <option value="public">Public</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="content" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                            Content (Markdown)
                        </label>
                        <div className="mt-2">
                            <textarea
                                id="content"
                                name="content"
                                rows={15}
                                className="block w-full rounded-md border-0 py-1.5 font-mono text-sm bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 px-3"
                                placeholder="# Introduction..."
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-x-6 pt-4 border-t border-gray-900/10 dark:border-zinc-800">
                        <Link href="/docs" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:underline">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Publish Doc
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
