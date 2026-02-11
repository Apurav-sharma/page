export default function Header() {
    return (
        <div className="w-full bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">

            <div className="flex items-center gap-6">
                <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
                    BlogSpace
                </h1>

                <input
                    type="text"
                    placeholder="Search articles..."
                    className="hidden md:block px-4 py-2 w-64 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
            </div>

            <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                <button className="hover:text-indigo-600 transition">Home</button>
                <button className="hover:text-indigo-600 transition">Trending</button>
                <button className="hover:text-indigo-600 transition">Categories</button>
            </div>

            <div className="flex gap-3">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 transition">
                    Login
                </button>

                <button className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-sm">
                    Sign Up
                </button>
            </div>

        </div>
    );
}