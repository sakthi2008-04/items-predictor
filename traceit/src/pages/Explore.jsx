import "./Explore.css";

function Explore() {
    return (
        <div className="explore">
            <h1>Explore Found Items</h1>

            <p>Find the items reported by other people.</p>

            <div className="item-list">
                <div className="item">
                    <h3>Mobile Phone</h3>
                    <p>Category: Electronics</p>
                    <p>Location: Chennai</p>
                    <button>View Details</button>
                </div>

                <div className="item">
                    <h3>School Bag</h3>
                    <p>Category: Bags</p>
                    <p>Location: Madurai</p>
                    <button>View Details</button>
                </div>
            </div>
        </div>
    );
}

export default Explore;