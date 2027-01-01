import "./Register.css";

function Register() {
    return (
        <div className="register">
            <h1>Create Account</h1>

            <p>Join TraceIt today!</p>

            <form>
                <label>Name</label>
                <input type="text" placeholder="Enter your name" />

                <label>Email</label>
                <input type="email" placeholder="Enter your email" />

                <label>Password</label>
                <input type="password" placeholder="Enter password" />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;