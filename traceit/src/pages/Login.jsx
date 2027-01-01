
import "./login.css";

function Login() {
    return (
        <div className="login">
            <h1>Welcome Back!</h1>

            <p>Login to your TraceIt account</p>

            <form>
                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                />

                <button type="submit">Login</button>
            </form>

            <p>Don't have an account? Register</p>
        </div>
    );
}



export default Login;