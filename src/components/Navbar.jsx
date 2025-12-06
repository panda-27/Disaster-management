import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, BookOpen, UserCheck, Phone, Map as MapIcon } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">Disaster2.0</Link>

                <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <li><Link to="/" onClick={() => setIsOpen(false)}><Home size={18} /> Home</Link></li>
                    <li><Link to="/map" onClick={() => setIsOpen(false)}><MapIcon size={18} /> Live Map</Link></li>
                    <li><Link to="/resources" onClick={() => setIsOpen(false)}><BookOpen size={18} /> Resources</Link></li>
                    <li><Link to="/contacts" onClick={() => setIsOpen(false)}><Phone size={18} /> Contacts</Link></li>
                    <li><Link to="/safe-status" onClick={() => setIsOpen(false)}><UserCheck size={18} /> Safe Status</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
