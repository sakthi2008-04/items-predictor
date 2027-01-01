import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <h2>💚 TraceIt</h2>

            <p>Helping people find their lost belongings.</p>

            <div className="footer-links">
                <a href="/">Home</a>
                <a href="/explore">Explore</a>
                <a href="/login">Login</a>
            </div>

            <p className="copyright">
                © 2027 TraceIt. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;