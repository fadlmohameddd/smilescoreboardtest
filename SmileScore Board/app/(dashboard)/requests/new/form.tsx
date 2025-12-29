"use client";

import { createRequest } from "@/app/actions/requests";
import AITextarea from "@/app/components/AITextarea";
import Link from "next/link";

interface Product {
    id: string;
    name: string;
}

export default function NewRequestForm({ products }: { products: Product[] }) {
    return (
        <form action={createRequest} className="mt-6 space-y-6">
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
                        placeholder="e.g. Add Dark Mode"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="product_id" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Product
                    </label>
                    <div className="mt-2">
                        <select
                            id="product_id"
                            name="product_id"
                            required
                            className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                        >
                            <option value="" disabled selected>Select a product</option>
                            {products.map((p) => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor="priority" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Priority
                    </label>
                    <div className="mt-2">
                        <select
                            id="priority"
                            name="priority"
                            required
                            className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium" selected>Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                </div>
            </div>

            <AITextarea
                name="description"
                label="Description / Feedback"
                placeholder="Paste original user feedback or describe feature..."
                mode="refine"
            />

            <div className="flex items-center justify-end gap-x-6 pt-4 border-t border-gray-900/10 dark:border-zinc-800">
                <Link href="/requests" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:underline">
                    Cancel
                </Link>
                <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Create Request
                </button>
            </div>
        </form>
    );
}
