import "./Report.css";

function Report() {
    return (
        <div className="report">
            <h1>Report an Item</h1>

            <form>
                <label>Item Name</label>
                <input type="text" placeholder="Enter item name" />

                <label>Category</label>
                <select>
                    <option>Select Category</option>
                    <option>Electronics</option>
                    <option>Bags</option>
                    <option>Documents</option>
                    <option>Others</option>
                </select>

                <label>Location</label>
                <input type="text" placeholder="Enter location" />

                <label>Date</label>
                <input type="date" />

                <label>Description</label>
                <textarea placeholder="Describe the item"></textarea>

                <button type="submit">Submit Report</button>
            </form>
        </div>
    );
}

export default Report;