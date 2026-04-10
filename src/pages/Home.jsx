import { useLanguage } from '../i18n/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { HiLightBulb, HiPlayCircle, HiChartBar, HiSparkles, HiBolt, HiBookOpen, HiFire } from 'react-icons/hi2';
import { useState, useEffect } from 'react';

const dailyTips = {
    en: [
        "Turn off lights and fans when leaving a room. This simple habit can save up to 10% of your electricity bill.",
        "Replace old incandescent bulbs with LED lights — they use 75% less energy and last 25 times longer!",
        "Unplug appliances when not in use. Even on standby, they consume 'phantom' energy.",
        "Use natural ventilation during cooler hours instead of running fans all day.",
        "Schedule irrigation pumps during off-peak hours (10 PM - 6 AM) for lower electricity rates.",
        "Clean or replace AC and cooler filters monthly — dirty filters make them work 15% harder.",
        "Sun-dry clothes instead of using electric dryers. Save energy and get fresh-smelling clothes!",
        "Use a pressure cooker — it cooks food 70% faster, saving both LPG and electricity.",
        "Paint walls with light colors to reflect more natural light and reduce the need for artificial lighting.",
        "Plant shade trees near your home to naturally reduce indoor temperature and AC usage."
    ],
    te: [
        "గది నుండి బయటకు వెళ్ళేటప్పుడు లైట్లు మరియు ఫ్యాన్‌లను ఆఫ్ చేయండి. ఈ సాధారణ అలవాటు మీ విద్యుత్ బిల్లులో 10% వరకు ఆదా చేయగలదు.",
        "పాత ఇన్‌కాండసెంట్ బల్బులను LED లైట్లతో భర్తీ చేయండి — అవి 75% తక్కువ శక్తిని ఉపయోగిస్తాయి!",
        "ఉపయోగించనప్పుడు ఉపకరణాలను అన్‌ప్లగ్ చేయండి. స్టాండ్‌బైలో కూడా అవి 'ఫాంటమ్' శక్తిని వినియోగిస్తాయి.",
        "రోజంతా ఫ్యాన్‌లు నడపడానికి బదులుగా చల్లని సమయాలలో సహజ వెంటిలేషన్ ఉపయోగించండి.",
        "తక్కువ విద్యుత్ రేట్ల కోసం ఆఫ్-పీక్ గంటలలో (10 PM - 6 AM) నీటిపారుదల పంపులను షెడ్యూల్ చేయండి.",
        "AC మరియు కూలర్ ఫిల్టర్లను నెలవారీ శుభ్రం చేయండి — మురికి ఫిల్టర్లు వాటిని 15% ఎక్కువగా పనిచేయిస్తాయి.",
        "ఎలక్ట్రిక్ డ్రయర్లు ఉపయోగించడానికి బదులు ఎండలో బట్టలు ఆరబెట్టండి.",
        "ప్రెషర్ కుక్కర్ ఉపయోగించండి — ఇది 70% వేగంగా వంట చేస్తుంది.",
        "ఎక్కువ సహజ కాంతిని ప్రతిబింబించడానికి గోడలకు తేలికపాటి రంగులతో పెయింట్ చేయండి.",
        "ఇంటి సమీపంలో నీడ చెట్లను నాటండి — ఇది AC వాడకాన్ని తగ్గిస్తుంది."
    ],
    hi: [
        "कमरे से बाहर जाते समय लाइट और पंखे बंद करें। यह आदत बिजली बिल में 10% तक बचत कर सकती है।",
        "पुराने बल्बों को LED लाइट्स से बदलें — ये 75% कम ऊर्जा इस्तेमाल करती हैं!",
        "जब उपयोग में न हों तो उपकरणों का प्लग निकालें। स्टैंडबाय में भी वे 'फैंटम' ऊर्जा खपत करते हैं।",
        "पूरे दिन पंखे चलाने के बजाय ठंडे समय में प्राकृतिक हवा का उपयोग करें।",
        "कम बिजली दरों के लिए ऑफ-पीक घंटों (10 PM - 6 AM) में सिंचाई पंप चलाएं।",
        "AC और कूलर फिल्टर मासिक रूप से साफ करें — गंदे फिल्टर 15% अधिक बिजली खपत करते हैं।",
        "इलेक्ट्रिक ड्रायर के बजाय धूप में कपड़े सुखाएं।",
        "प्रेशर कुकर का उपयोग करें — यह 70% तेजी से खाना पकाता है।",
        "दीवारों पर हल्के रंग का पेंट करें ताकि अधिक प्राकृतिक प्रकाश परावर्तित हो।",
        "घर के पास छायादार पेड़ लगाएं — इससे AC का उपयोग कम होगा।"
    ]
};

export default function Home() {
    const { t, lang } = useLanguage();
    const navigate = useNavigate();
    const [tipIndex, setTipIndex] = useState(0);
    const [stats, setStats] = useState({ energySaved: 0, tipsRead: 0, streak: 0 });

    useEffect(() => {
        // Get daily tip based on day of year
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
        const tips = dailyTips[lang] || dailyTips['en'];
        setTipIndex(dayOfYear % tips.length);

        // Load stats from localStorage
        const saved = JSON.parse(localStorage.getItem('ecosaver-stats') || '{}');
        setStats({
            energySaved: saved.energySaved || 42,
            tipsRead: saved.tipsRead || 15,
            streak: saved.streak || 7
        });
    }, [lang]);

    const tips = dailyTips[lang] || dailyTips['en'];

    const quickLinks = [
        { icon: <HiLightBulb />, label: t('home_explore_tips'), path: '/tips', color: '#f59e0b' },
        { icon: <HiPlayCircle />, label: t('home_watch_videos'), path: '/videos', color: '#ef4444' },
        { icon: <HiChartBar />, label: t('home_track_usage'), path: '/tracker', color: '#3b82f6' },
        { icon: <HiSparkles />, label: t('home_get_recommendations'), path: '/recommendations', color: '#8b5cf6' },
    ];

    return (
        <div className="page home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">⚡ {t('app_name')}</div>
                    <h1 className="hero-title">{t('home_welcome')}</h1>
                    <p className="hero-subtitle">{t('home_subtitle')}</p>
                </div>
                <div className="hero-decoration">
                    <div className="hero-glow"></div>
                </div>
            </section>

            {/* Stats Cards */}
            <section className="stats-section">
                <div className="stat-card energy-card">
                    <div className="stat-icon"><HiBolt /></div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.energySaved}</span>
                        <span className="stat-unit">{t('home_kwh')}</span>
                    </div>
                    <span className="stat-label">{t('home_energy_saved')}</span>
                </div>
                <div className="stat-card tips-card">
                    <div className="stat-icon"><HiBookOpen /></div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.tipsRead}</span>
                    </div>
                    <span className="stat-label">{t('home_tips_read')}</span>
                </div>
                <div className="stat-card streak-card">
                    <div className="stat-icon"><HiFire /></div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.streak}</span>
                        <span className="stat-unit">{t('home_days')}</span>
                    </div>
                    <span className="stat-label">{t('home_day_streak')}</span>
                </div>
            </section>

            {/* Tip of the Day */}
            <section className="tip-of-day">
                <div className="tip-header">
                    <HiLightBulb className="tip-bulb" />
                    <h2>{t('home_tip_of_day')}</h2>
                </div>
                <p className="tip-text">{tips[tipIndex]}</p>
                <div className="tip-dots">
                    {tips.slice(0, 5).map((_, i) => (
                        <span
                            key={i}
                            className={`tip-dot ${i === tipIndex % 5 ? 'active' : ''}`}
                            onClick={() => setTipIndex(i)}
                        ></span>
                    ))}
                </div>
            </section>

            {/* Quick Links */}
            <section className="quick-links">
                <h2>{t('home_quick_links')}</h2>
                <div className="quick-links-grid">
                    {quickLinks.map(link => (
                        <button
                            key={link.path}
                            className="quick-link-card"
                            onClick={() => navigate(link.path)}
                            style={{ '--accent': link.color }}
                        >
                            <span className="quick-link-icon">{link.icon}</span>
                            <span className="quick-link-label">{link.label}</span>
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
