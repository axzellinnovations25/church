import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

export default function FuneralsPage() {
    return (
        <>
            <PageHero title="Funerals" subtitle="Arranging a Catholic funeral with the parish" centered />
            <section className="section">
                <div className="container content-stack">
                    <div className="content-card">
                        <h2>Arranging a Funeral</h2>
                        <p>If someone close to you has died, the parish can help you plan the funeral liturgy. Speak with the parish office and your funeral director before confirming a date or time.</p>
                        <p>When you contact the office, share the name of the person who has died, your contact details and the name of your funeral director if you have chosen one. The clergy can guide you through the service, including readings, prayers and music.</p>
                        <Link to="/contact?category=pastoral_care&subject=Funeral%20Enquiry#contact-form" className="btn-primary">Contact the Parish Office</Link>
                    </div>
                    <div className="content-card">
                        <h2>Planning Your Own Funeral Mass</h2>
                        <p>The <a href="https://www.rcdwxm.org.uk/instructions-for-my-funeral-mass">Diocese of Wrexham’s funeral Mass guide</a> can help you record your wishes and share them with your family or parish priest.</p>
                    </div>
                </div>
            </section>
        </>
    )
}
