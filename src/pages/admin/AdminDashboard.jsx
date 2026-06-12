export default function AdminDashboard(){

return(
<div className="flex min-h-screen bg-black text-white">
{/* sidebar */}
    <div className="w-64 bg-zinc-900 p-6">
        <h2 className="text-xl font-bold mb-6">GEN Z ADMIN</h2>
        <ul className="space-y-4">
            <li className="hover:text-orange-500 cursor-pointer">Dashboard</li>
            <li className="hover:text-orange-500 cursor-pointer">Products</li>
            <li className="hover:text-orange-500 cursor-pointer">Orders</li>
            <li className="hover:text-orange-500 cursor-pointer">Users</li>
        </ul>
    </div>
{/* main content */}
    <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard </h1>
        <div className="grid grid-cols-3 gap-6">
            <div className="bg-zinc-900 p-6 rounded-xl">
                <h3>Total Users</h3>
                <p className="text-2xl font-bold">120</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl">
                <h3>Total Products</h3>
                <p className="text-2xl font-bold">60</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl">
                <h3>Total Orders</h3>
                <p className="text-2xl font-bold">35</p>
            </div>
        </div>
    </div>
</div>
)
}