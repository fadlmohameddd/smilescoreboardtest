export default async function OverviewPage() {
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Products</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">--</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Requests</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">--</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Roadmap Items</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">--</p>
                </div>
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Activity</h3>
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm p-6">
                    <p className="text-gray-500 dark:text-gray-400 text-sm">No recent activity found.</p>
                </div>
            </div>
        </div>
    );
}
