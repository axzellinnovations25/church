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
            <label>
                <span>Search the cathedral website</span>
                <input type="search" name="q" defaultValue={query} required maxLength={120} />
            </label>
            <button type="submit" className="btn-primary">Search</button>
        </form>
    )
}
