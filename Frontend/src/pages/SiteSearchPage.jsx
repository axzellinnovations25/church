import { Link, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SiteSearchForm from '../components/SiteSearchForm'
import { navItems } from '../lib/siteNavigation'

const extraPages = [
    { label: 'Mass & Sacraments', path: '/mass-sacraments' },
    { label: 'Cathedral Leadership', path: '/about#leadership' },
    { label: 'People of the Cathedral', path: '/about#people' },
    { label: 'History of the Cathedral', path: '/about#history' },
    { label: 'Art and Artefacts', path: '/about#artefacts', keywords: 'stained glass Santo Niño de Cebu artwork' },
    { label: 'Saint Richard Gwyn', path: '/about#richard-gwyn' },
    { label: 'Join Group', path: '/parish-groups/join', keywords: 'choir volunteering youth prayer ministries altar servers' },
    { label: 'Donate', path: '/donate', keywords: 'giving donations' },
    { label: 'Charities & Organisations', path: '/links#charities', keywords: 'CAFOD SVP Caritas Mary’s Meals' },
]

const pageKeywords = {
    '/mass-times': 'worship service schedule Sunday Wednesday Coedpoeth Holy Family weekday',
    '/cathedral-visits': 'opening hours tourism visitor tours schools colleges group',
    '/funerals': 'funeral bereavement booking requiem',
    '/reconciliation': 'confession penance Advent Lent',
    '/contact': 'address map email telephone secretary office hours directions Coedpoeth Holy Family',
    '/fundraising': 'Gift Aid Easyfundraising GoFundMe Vintage Cash Cow Sell Your Books legacies wills',
}

const pages = [
    ...navItems.flatMap(item => item.children ?? [item]),
    ...extraPages,
]

function words(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? []
}

export default function SiteSearchPage() {
    const [params] = useSearchParams()
    const query = (params.get('q') || '').trim().slice(0, 120)
    const terms = words(query)
    const results = terms.length ? pages.filter(({ label, path, keywords }) => {
        const pageWords = words(`${label} ${keywords || pageKeywords[path] || ''}`)
        return terms.every(term => pageWords.some(word => word.startsWith(term)))
    }) : []

    return (
        <>
            <PageHero title="Site Search" centered />
            <section className="section">
                <div className="container content-stack">
                    <SiteSearchForm key={query} query={query} />
                    {query && (
                        <div className="content-card">
                            <h2>Results for “{query}”</h2>
                            {results.length ? (
                                <ul className="bullet-list">
                                    {results.map(({ label, path }) => (
                                        <li key={path}><Link className="underline underline-offset-4" to={path}>{label}</Link></li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No pages found. Try a different search term.</p>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
