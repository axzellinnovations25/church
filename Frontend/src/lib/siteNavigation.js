export const navItems = [
    { label: 'Home', path: '/' },
    {
        label: 'Mass & Sacraments',
        path: '/mass-sacraments',
        children: [
            { label: 'Mass Times', path: '/mass-times' },
            { label: 'Baptism', path: '/baptism' },
            { label: 'First Holy Communion', path: '/first-holy-communion' },
            { label: 'Confirmation', path: '/confirmation' },
            { label: 'Marriage', path: '/marriage' },
            { label: 'Reconciliation', path: '/reconciliation' },
            { label: 'Funerals', path: '/funerals' },
            { label: 'Becoming a Catholic', path: '/becoming-catholic' },
            { label: 'Prayer & Devotions', path: '/prayer-devotions' },
        ],
    },
    {
        label: 'Parish',
        path: '/parish',
        children: [
            { label: 'Our Parish', path: '/parish' },
            { label: 'Parish Life', path: '/about' },
            { label: 'Pastoral Parish Council', path: '/parish-council' },
            { label: 'Parish Groups', path: '/parish-groups' },
            { label: 'Photo Gallery', path: '/gallery' },
            { label: 'Building Project', path: '/building-project' },
            { label: 'Fundraising & Income Generation', path: '/fundraising' },
            { label: 'Policies & Safeguarding', path: '/safeguarding' },
            { label: 'Pastoral Care', path: '/pastoral-care' },
            { label: 'School Links', path: '/schools' },
            { label: 'Cathedral Visits', path: '/cathedral-visits' },
            { label: 'Parking', path: '/parking' },
            { label: 'Cathedral Hire', path: '/cathedral-hire' },
        ],
    },
    {
        label: 'News & Events',
        path: '/news-events',
        children: [
            { label: 'News & Events', path: '/news-events' },
            { label: 'Events Calendar', path: '/events' },
            { label: 'News & Announcements', path: '/news' },
            { label: 'Weekly Newsletter', path: '/newsletter' },
            { label: 'Newsletter Archive', path: '/newsletter-archive' },
        ],
    },
    {
        label: 'Contact',
        path: '/contact',
        children: [
            { label: 'Contact Us', path: '/contact' },
            { label: 'Parish Registration', path: '/registration' },
        ],
    },
    {
        label: 'Links',
        path: '/links',
        children: [
            { label: 'Diocese of Wrexham', path: '/diocese' },
            { label: 'Useful Links', path: '/links' },
        ],
    },
]
