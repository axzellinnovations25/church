import { useNavigate } from 'react-router-dom'
import './SiteSearchForm.css'

export default function SiteSearchForm({ query = '' }) {
    const navigate = useNavigate()

    function search(event) {
        event.preventDefault()
        const term = new FormData(event.currentTarget).get('q').trim()
        if (term) navigate(`/search?${new URLSearchParams({ q: term })}`)
    }

    return (
        <form
            className="site-search-form"
            role="search"
            onSubmit={search}
        >
            <label className="site-search-field">
                <span className="site-search-label">Search the cathedral website</span>
                <div className="site-search-input-wrap">
                    <svg
                        className="site-search-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="search"
                        name="q"
                        defaultValue={query}
                        placeholder="Search Mass times, sacraments, visiting, contact..."
                        required
                        maxLength={120}
                    />
                </div>
            </label>
            <button type="submit" className="btn-primary site-search-submit">Search</button>
        </form>
    )
}
