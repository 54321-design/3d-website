import {footerLinks} from "../constants/index.js";

const Footer = () => {
    return (
        <footer>
            <div className="info">
                <p>360° Digital Marketing • SEO • PPC • <span>Social Media</span> • Content</p>
                <img src="/logo.png" alt="Digibirds360 logo"/>
            </div>

            <hr />

            <div className="links">
                <p>Copyright © 2025 Digibirds360. All rights reserved.</p>

                <ul>
                    {footerLinks.map(({label, link }) => (
                        <li key={label}>
                            <a href={link}>{label}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
export default Footer