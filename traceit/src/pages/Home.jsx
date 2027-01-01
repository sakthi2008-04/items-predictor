
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home">
            <h1>Lost something? Find it here!</h1>

            <p>
                Lost something or found an item?
                TraceIt helps you connect with people
                and find lost belongings.
            </p>
            <Link to="/report">
            <button>Report Item</button>
            </Link>
            <Link to="/explore">
            <button>Explore Items</button>
            </Link>
        </div>
    );
}

export default Home;
