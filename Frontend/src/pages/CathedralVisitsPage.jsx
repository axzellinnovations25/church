import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

export default function CathedralVisitsPage() {
    return (
        <>
            <PageHero title="Cathedral Visits" subtitle="Plan a visit to St Mary's Cathedral in Wrexham" centered />
            <section className="section">
                <div className="container content-stack">
                    <div className="content-card">
                        <h2>Visiting the Cathedral</h2>
                        <p>St Mary&apos;s Cathedral is on Regent Street, Wrexham, LL11 1RB. See <Link to="/contact">Contact Us</Link> for directions and the <Link to="/newsletter">weekly newsletter</Link> for current opening hours.</p>
                    </div>
                    <div className="content-card">
                        <h2>Group Visits and Tours</h2>
                        <p>Contact the parish secretary for information about guided tours. Schools, colleges and other groups can arrange a visit. Please include your group size, preferred dates and any access needs.</p>
                        <Link to="/contact?category=cathedral_tours&subject=Cathedral%20Visit#contact-form" className="btn-primary">Arrange a Visit</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
