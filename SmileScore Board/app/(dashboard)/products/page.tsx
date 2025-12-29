import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Plus } from "lucide-react";

export default async function ProductsPage() {
    const supabase = createClient();
    const { data: products, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Products</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Manage your product portfolio
                    </p>
                </div>
                <Link
                    href="/products/new"
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                </Link>
            </div>

            {(!products || products.length === 0) ? (
                <div className="text-center py-12 bg-white dark:bg-zinc-900 rounded-xl border border-dashed border-gray-300 dark:border-zinc-800">
                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No products</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating a new product.</p>
                    <div className="mt-6">
                        <Link
                            href="/products/new"
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                            New Product
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            className="relative group bg-white dark:bg-zinc-900 p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-xl border border-gray-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all shadow-sm hover:shadow-md"
                        >
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                                    {product.name}
                                </h3>
                                {product.active ? (
                                    <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">Active</span>
                                ) : (
                                    <span className="inline-flex items-center rounded-full bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 ring-1 ring-inset ring-gray-500/10">Inactive</span>
                                )}
                            </div>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                {product.description || "No description provided."}
                            </p>
                            <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                                <span className="font-mono bg-gray-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">/{product.slug}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
