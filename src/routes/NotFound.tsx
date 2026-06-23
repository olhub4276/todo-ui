import { Link } from "react-router-dom";

export default function NotFound() {

    return (
        <div>
            <h1 className="text-red-400">
                404 Not Found
            </h1>

            <Link to="/todos">
                Home
            </Link>
        </div>
    );
}