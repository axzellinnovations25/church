import { Link } from 'react-router-dom'
import cathedralLogo from '../assets/cathedral-logo.png'
import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                {/* Col 1: Logo + tagline */}
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <img className="footer-logo-image" src={cathedralLogo} alt="St Mary's Cathedral, Wrexham" />
                        <div>
                            <div className="footer-logo-name">St Mary's Cathedral</div>
                            <div className="footer-logo-sub">WREXHAM</div>
                        </div>
                    </Link>
                    <p className="footer-tagline">
                        Mother Church of the Diocese of Wrexham, serving our Catholic community with faith, hope, and charity.
                    </p>
                </div>

                {/* Col 2: Contact */}
                <div className="footer-col">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-list">
                        <li>
                            <span className="footer-icon">📍</span>
                            <span>St Mary's Cathedral<br />Regent Street<br />Wrexham, LL11 1RB</span>
                        </li>
                        <li>
                            <span className="footer-icon">📞</span>
                            <a href="tel:01978263943">01978 263943</a>
                        </li>
                        <li>
                            <span className="footer-icon">✉</span>
                            <a href="mailto:secretarywrexhamcathedral@rcdwxm.org.uk">secretarywrexhamcathedral@rcdwxm.org.uk</a>
                        </li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Parish Links</h4>
                    <ul className="footer-links-list">
                        <li><Link to="/newsletter">Weekly Newsletter</Link></li>
                        <li><Link to="/registration">Parish Registration</Link></li>
                        <li><Link to="/news-events">News &amp; Events</Link></li>
                        <li><Link to="/building-project">Building Project Updates</Link></li>
                        <li><Link to="/parish-groups">Parish Groups</Link></li>
                        <li><Link to="/cathedral-hire">Cathedral Hire</Link></li>
                        <li><Link to="/parking">Parking</Link></li>
                        <li><Link to="/safeguarding">Policies &amp; Safeguarding</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Useful Links</h4>
                    <ul className="footer-links-list">
                        <li><Link to="/diocese">Diocese of Wrexham</Link></li>
                        <li><Link to="/schools">School Links</Link></li>
                        <li><Link to="/links#charities">Charities &amp; Organisations</Link></li>
                        <li><a href="https://www.facebook.com/wrexhamcathedral/" target="_blank" rel="noopener noreferrer">Cathedral Facebook</a></li>
                        <li><a href="https://www.instagram.com/dioceseofwrexham/" target="_blank" rel="noopener noreferrer">Diocese Instagram</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>© 2026 St Mary's Cathedral, Wrexham. All rights reserved. Registered Charity.</p>
                </div>
            </div>
        </footer>
    )
}
