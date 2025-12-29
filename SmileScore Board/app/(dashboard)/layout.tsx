import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { LogOut, LayoutDashboard, Box, MessageSquare, Map, FileText, History } from "lucide-react";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return redirect("/login");
    }

    const signOut = async () => {
        "use server";
        const supabase = createClient();
        await supabase.auth.signOut();
        return redirect("/login");
    };

    const menuItems = [
        { name: "Overview", href: "/", icon: LayoutDashboard },
        { name: "Products", href: "/products", icon: Box },
        { name: "Requests", href: "/requests", icon: MessageSquare },
        { name: "Roadmap", href: "/roadmap", icon: Map },
        { name: "Docs", href: "/docs", icon: FileText },
        { name: "Changelog", href: "/changelog", icon: History },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-zinc-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-zinc-950 border-r border-gray-200 dark:border-zinc-800 flex flex-col">
                <div className="p-6">
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                        Product Hub
                    </h1>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <item.icon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300" />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]" title={user.email}>
                            {user.email}
                        </span>
                    </div>
                    <form action={signOut}>
                        <button className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                            <LogOut className="mr-3 h-5 w-5" />
                            Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
