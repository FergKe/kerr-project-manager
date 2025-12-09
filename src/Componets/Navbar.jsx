import { Link } from "react-router-dom";


export default function NavBar () {

    return (
        <div className="flex bg-emerald-500 h-12 items-center">
            <Link to="/" className="grow text-center font-bold text-white text-xl">Proofing</Link>
            <Link to="/production" className="grow text-center font-bold text-white text-xl">Production</Link>
            <Link to="/invoice" className="grow text-center font-bold text-white text-xl">Invoicing</Link>
        </div>
    )
}