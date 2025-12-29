import { createProduct } from "@/app/actions/products";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewProductPage() {
    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/products" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
            </Link>

            <div className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-gray-900/5 dark:ring-zinc-800 rounded-xl p-8">
                <h2 className="text-xl font-semibold leading-7 text-gray-900 dark:text-white">Create New Product</h2>
                <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                    Add a new product to your portfolio to start tracking requests and roadmaps.
                </p>

                <form action={createProduct} className="mt-6 space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                            Product Name
                        </label>
                        <div className="mt-2">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                required
                                className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="e.g. Calify"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="slug" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                            Slug
                        </label>
                        <div className="mt-2">
                            <input
                                type="text"
                                name="slug"
                                id="slug"
                                required
                                className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="e.g. calify"
                            />
                        </div>
                        <p className="mt-2 text-xs text-gray-500">Used in URLs and internal references.</p>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                            Description
                        </label>
                        <div className="mt-2">
                            <textarea
                                id="description"
                                name="description"
                                rows={3}
                                className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="Brief description of the product..."
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-x-6 pt-4 border-t border-gray-900/10 dark:border-zinc-800">
                        <Link href="/products" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:underline">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Create Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
