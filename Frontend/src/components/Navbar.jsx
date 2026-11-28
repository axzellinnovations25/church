import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { queryClient } from '../lib/queryClient'
import { prefetchPublicDataForPath } from '../lib/publicData'
import { navItems } from '../lib/siteNavigation'
import cathedralLogo from '../assets/cathedral-logo.png'
import './Navbar.css'

function isRouteMatch(pathname, path) {
    if (!path) {
        return false
    }

    if (pathname === path) {
        return true
    }

    return pathname.startsWith(`${path}/`)
}

function getActiveChild(item, pathname) {
    if (!item?.children?.length) {
        return null
    }

    return item.children.find(child => isRouteMatch(pathname, child.path)) || null
}

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [openDropdown, setOpenDropdown] = useState(null)
    const [expandedMobileCategories, setExpandedMobileCategories] = useState({})
    const location = useLocation()
    const pathname = location.pathname
    const prefetch = path => prefetchPublicDataForPath(queryClient, path)

    const handleToggleMobile = () => {
        setMobileOpen(prev => {
            const nextOpen = !prev
            if (nextOpen) {
                const activeCategory = navItems.find(item => item.children && getActiveChild(item, pathname))
                if (activeCategory) {
                    setExpandedMobileCategories(prevExpanded => ({
                        ...prevExpanded,
                        [activeCategory.label]: true,
                    }))
                }
            }
            return nextOpen
        })
    }

    // Lock body scroll when mobile menu drawer is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileOpen])

    // Close mobile menu on desktop window resize
    useEffect(() => {
        function handleResize() {
            if (window.innerWidth > 1024) {
                setMobileOpen(false)
            }
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const toggleMobileCategory = (label) => {
        setExpandedMobileCategories(prev => ({
            ...prev,
            [label]: !prev[label],
        }))
    }

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                {/* Logo */}
                <Link to="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
                    <img className="navbar-logo-image" src={cathedralLogo} alt="St Mary's Cathedral, Wrexham" />
                    <span className="navbar-logo-text">
                        <span className="navbar-logo-name">St Mary&apos;s Cathedral</span>
                        <span className="navbar-logo-sub">WREXHAM</span>
                    </span>
                </Link>

                <ul
                    className="navbar-links"
                    onMouseLeave={() => setOpenDropdown(null)}
                >
                    {navItems.map(item => (
                        <li
                            key={item.label}
                            className="nav-item"
                            onBlur={event => {
                                if (!event.currentTarget.contains(event.relatedTarget)) {
                                    setOpenDropdown(null)
                                }
                            }}
                        >
                            {item.children ? (
                                <>
                                    <Link
                                        to={item.path}
                                        className={`nav-link ${getActiveChild(item, pathname) ? 'active' : ''}`}
                                        onMouseEnter={() => {
                                            setOpenDropdown(item.label)
                                            prefetch(item.path)
                                        }}
                                        onFocus={() => {
                                            setOpenDropdown(item.label)
                                            prefetch(item.path)
                                        }}
                                        aria-expanded={openDropdown === item.label}
                                    >
                                        {item.label} <span className="dropdown-arrow">▼</span>
                                    </Link>
                                    {openDropdown === item.label && (
                                        <ul className="dropdown">
                                            {item.children.map(child => (
                                                <li key={child.label}>
                                                    <Link
                                                        to={child.path}
                                                        className={`dropdown-link ${isRouteMatch(pathname, child.path) ? 'active' : ''}`}
                                                        onMouseEnter={() => prefetch(child.path)}
                                                        onFocus={() => prefetch(child.path)}
                                                        onClick={() => setOpenDropdown(null)}
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </>
                            ) : (
                                <Link
                                    to={item.path}
                                    className={`nav-link ${isRouteMatch(pathname, item.path) ? 'active' : ''}`}
                                    onMouseEnter={() => prefetch(item.path)}
                                    onFocus={() => prefetch(item.path)}
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                <Link to="/donate" className="btn-gold navbar-donate">Donate</Link>

                <button
                    className={`hamburger ${mobileOpen ? 'open' : ''}`}
                    onClick={handleToggleMobile}
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-nav-menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Drawer Backdrop */}
            {mobileOpen && (
                <div
                    className="mobile-menu-backdrop"
                    onClick={() => setMobileOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Navigation Sidebar Drawer */}
            {mobileOpen && (
                <div id="mobile-nav-menu" className="mobile-menu">
                    <div className="mobile-menu-inner">
                        {navItems.map(item => {
                            const isExpanded = !!expandedMobileCategories[item.label]
                            const hasActiveChild = getActiveChild(item, pathname)
                            const isParentActive = isRouteMatch(pathname, item.path) || hasActiveChild

                            return (
                                <div key={item.label} className={`mobile-nav-group ${isExpanded ? 'is-expanded' : ''}`}>
                                    {item.children ? (
                                        <>
                                            <div className="mobile-group-header">
                                                <Link
                                                    to={item.path}
                                                    className={`mobile-link ${isParentActive ? 'active' : ''}`}
                                                    onTouchStart={() => prefetch(item.path)}
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {item.label}
                                                </Link>
                                                <button
                                                    type="button"
                                                    className={`mobile-expand-btn ${isExpanded ? 'expanded' : ''}`}
                                                    onClick={() => toggleMobileCategory(item.label)}
                                                    aria-label={`${isExpanded ? 'Minimize' : 'Expand'} ${item.label} section`}
                                                    aria-expanded={isExpanded}
                                                >
                                                    <span className="expand-chevron">▼</span>
                                                </button>
                                            </div>
                                            {isExpanded && (
                                                <div className="mobile-sub">
                                                    {item.children.map(child => (
                                                        <Link
                                                            key={child.label}
                                                            to={child.path}
                                                            className={`mobile-sub-link ${isRouteMatch(pathname, child.path) ? 'active' : ''}`}
                                                            onTouchStart={() => prefetch(child.path)}
                                                            onClick={() => setMobileOpen(false)}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link
                                            to={item.path}
                                            className={`mobile-link ${isRouteMatch(pathname, item.path) ? 'active' : ''}`}
                                            onTouchStart={() => prefetch(item.path)}
                                            onClick={() => setMobileOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </div>
                            )
                        })}
                        <div className="mobile-donate-wrapper">
                            <Link
                                to="/donate"
                                className="btn-gold mobile-donate-btn"
                                onClick={() => setMobileOpen(false)}
                            >
                                Donate
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

