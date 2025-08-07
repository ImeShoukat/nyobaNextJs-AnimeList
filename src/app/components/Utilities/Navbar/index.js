import Link from "next/link";
const Navbar = () => {
    return (
        <header className="bg-indigo-500">
            <div className="flex md:flex-row flex-col justify-between p-4 align-center">
                <Link href='/' className="font-bold text-white text-3xl">AnimeCuy</Link>
                <input placeholder="Cari Anime" className="bg-white" />
            </div>
        </header>
    )
}

export default Navbar;