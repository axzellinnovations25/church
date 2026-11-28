import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import PageHero from '../components/PageHero'
import { publicQueries } from '../lib/publicData'
import './MassTimesPage.css'

const regularMassTimes = [
    { id: 'cathedral-sunday-1030', day: 'Sunday', start_time: '10.30am', location: "St Mary's Cathedral" },
    { id: 'cathedral-sunday-1900', day: 'Sunday', start_time: '7.00pm', location: "St Mary's Cathedral" },
    { id: 'coedpoeth-sunday-0900', day: 'Sunday', start_time: '9.00am', location: 'Holy Family Church, Coedpoeth' },
    { id: 'coedpoeth-wednesday-1800', day: 'Wednesday', start_time: '6.00pm', location: 'Holy Family Church, Coedpoeth' },
]

const sacramentCards = [
    { title: 'Baptism', description: 'Preparation and reception for infants, children, and adults entering the Church.', link: '/baptism' },
    { title: 'First Holy Communion', description: 'Preparation for baptised Catholic children in school year 3 and above.', link: '/first-holy-communion' },
    { title: 'Confirmation', description: 'Preparation for young people from school year 8 who have received Holy Communion.', link: '/confirmation' },
    { title: 'Marriage', description: 'Preparation, meetings with clergy, and practical guidance for weddings in the parish.', link: '/marriage' },
    { title: 'Reconciliation', description: 'Regular confession times and guidance for the Sacrament of Reconciliation.', link: '/reconciliation' },
    { title: 'Becoming a Catholic', description: 'RCIA for those exploring the Catholic faith or seeking full communion with the Church.', link: '/becoming-catholic' },
]

const prayerSchedule = [
    { title: 'Ignatian Prayer Group', schedule: 'Fortnightly during term time, 7.00pm to 8.30pm', description: 'Praying with the Sunday Mass readings in person or online.' },
    { title: 'Rosary', schedule: 'Fridays at 6.00pm in Malayalam and Saturdays after 9.00am Mass', description: 'All are welcome to join this regular parish devotion.' },
    { title: 'Exposition and Rosary', schedule: 'Every second Friday, 4.00pm to 5.45pm', description: 'Prayer and reflection before the Blessed Sacrament.' },
    { title: 'Stations of the Cross', schedule: 'During Lent at the Cathedral and Coedpoeth', description: 'See the weekly newsletter for published seasonal times.' },
]

export default function MassTimesPage({ title = 'Mass & Sacraments' }) {
    const { data: massTimes = [] } = useQuery(publicQueries.massTimes)
    const [locationFilter, setLocationFilter] = useState('cathedral')

    const matchesLocation = ({ location }) => {
        const isCoedpoeth = /coedpoeth|holy family/i.test(location || '')
        return locationFilter === 'coedpoeth' ? isCoedpoeth : !isCoedpoeth
    }
    const publishedTimes = massTimes.filter(matchesLocation)
    const schedule = publishedTimes.length ? publishedTimes : regularMassTimes.filter(matchesLocation)

    const groupedByLocationThenDay = schedule.reduce((acc, item) => {
        const locationKey = item.location || "St Mary's Cathedral"
        const locationGroup = acc[locationKey] || {}
        const day = item.day || 'Day'
        const times = locationGroup[day] || []
        locationGroup[day] = [...times, item.start_time].filter(Boolean)
        acc[locationKey] = locationGroup
        return acc
    }, {})

    return (
        <div className="mass-sac-page">
            <PageHero
                title={title}
                subtitle="Regular worship, confession, sacramental preparation, and prayer at St Mary's Cathedral"
                centered={true}
            />

            <div className="container">
                <section className="section mass-schedule-section">
                    <h2 className="section-title">Regular Mass Schedule</h2>
                    <p className="section-subtitle">See the <Link to="/newsletter">weekly newsletter</Link> for midweek Mass times at the Cathedral.</p>

                    <div className="mt-filter-bar" role="group" aria-label="Filter Mass times by location">
                        <button type="button" aria-pressed={locationFilter === 'cathedral'} className={`mt-filter-tab ${locationFilter === 'cathedral' ? 'active' : ''}`} onClick={() => setLocationFilter('cathedral')}>
                            Cathedral
                        </button>
                        <button type="button" aria-pressed={locationFilter === 'coedpoeth'} className={`mt-filter-tab ${locationFilter === 'coedpoeth' ? 'active' : ''}`} onClick={() => setLocationFilter('coedpoeth')}>
                            Coedpoeth
                        </button>
                    </div>

                    <div className="mt-schedule">
                        {Object.keys(groupedByLocationThenDay).length ? Object.entries(groupedByLocationThenDay).map(([location, days]) => (
                            <div key={location} className="mt-location-block">
                                <h3 className="mt-location-title">{location}</h3>
                                <div className="mt-day-grid">
                                    {Object.entries(days).map(([day, times]) => (
                                        <div key={`${location}-${day}`} className="mt-day-card">
                                            <div className="mt-day-head">
                                                <span className="mt-day-name">{day}</span>
                                                <span className="mt-day-count">{times.length} time{times.length === 1 ? '' : 's'}</span>
                                            </div>
                                            <div className="mt-time-list">
                                                {times.map((time) => (
                                                    <span key={`${location}-${day}-${time}`} className="mt-time-pill">{time}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )) : (
                            <div className="content-card" style={{ textAlign: 'center' }}>
                                <h3>No schedule yet</h3>
                                <p>Published Mass times will appear here automatically.</p>
                            </div>
                        )}
                    </div>

                    <div className="contact-strip" style={{ marginTop: '32px' }}>
                        <h3 style={{ marginBottom: '12px', fontFamily: 'Playfair Display, serif' }}>Please notice</h3>
                        <p style={{ color: 'var(--white)', margin: 0 }}>
                            Mass and Confession times may change. See the <Link to="/newsletter">latest weekly newsletter</Link> for the current schedule.
                        </p>
                        <p style={{ color: 'var(--white)', margin: '12px 0 0' }}>
                            During building work, check the newsletter for changes to service locations or access before travelling. See <Link to="/building-project">building project updates</Link> for project news.
                        </p>
                    </div>
                </section>

                <section className="section bg-light-full-width">
                    <div className="container">
                        <h2 className="section-title">Sacramental Life</h2>
                        <p className="section-subtitle">Preparation and guidance for the sacraments celebrated in Cathedral parish</p>

                        <div className="grid-3 sacrament-grid">
                            {sacramentCards.map((sac) => (
                                <div key={sac.title} className="card sacrament-card">
                                    <div className="sac-icon-box">
                                        <span className="sac-icon">{sac.title.slice(0, 2).toUpperCase()}</span>
                                    </div>
                                    <h3 className="sac-title">{sac.title}</h3>
                                    <p className="sac-desc">{sac.description}</p>
                                    <Link to={sac.link} className="btn-outline-sm">Learn More</Link>
                                </div>
                            ))}
                        </div>

                        <div className="info-banner">
                            <div className="info-banner-icon">i</div>
                            <div className="info-banner-content">
                                <h3>Other Sacramental Support</h3>
                                <p>
                                    For help <Link to="/funerals">arranging a funeral</Link>, see our funeral guidance. For the Sacrament of the Sick, home Communion visits, vocations, or diaconate enquiries, contact the parish office or clergy team.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section">
                    <h2 className="section-title">Prayer And Devotion</h2>
                    <p className="section-subtitle">Regular times may change during Holy Days and parish events; please check the weekly newsletter before travelling.</p>

                    <div className="grid-2 other-services-grid">
                        {prayerSchedule.map((service) => (
                            <div key={service.title} className="card service-card">
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-schedule">{service.schedule}</p>
                                <p className="service-desc">{service.description}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '28px' }}>
                        <Link to="/prayer-devotions" className="btn-primary">Prayer & Devotions Page</Link>
                    </div>
                </section>
            </div>
        </div>
    )
}
