import { useLanguage } from '../i18n/LanguageContext';

const videos = [
    {
        id: 'dQw4w9WgXcQ',
        youtubeId: '0SJIm7EpKKw',
        title: { en: 'How to Save Electricity at Home', te: 'ఇంటిలో విద్యుత్ ఆదా ఎలా', hi: 'घर पर बिजली कैसे बचाएं' },
        description: { en: 'Simple tips to reduce your home electricity bill by up to 40%', te: 'మీ ఇంటి విద్యుత్ బిల్లును 40% వరకు తగ్గించడానికి సులభమైన చిట్కాలు', hi: 'अपने घर का बिजली बिल 40% तक कम करने के आसान टिप्स' },
        category: 'home'
    },
    {
        id: 'vid2',
        youtubeId: 'xKxrkht7CpY',
        title: { en: 'LED vs CFL vs Incandescent Bulbs', te: 'LED vs CFL vs ఇన్‌కాండసెంట్ బల్బులు', hi: 'LED vs CFL vs पुराने बल्ब' },
        description: { en: 'Comparison of different lighting options and their energy consumption', te: 'వివిధ లైటింగ్ ఎంపికలు మరియు వాటి శక్తి వినియోగం యొక్క పోలిక', hi: 'विभिन्न लाइटिंग विकल्पों और उनकी ऊर्जा खपत की तुलना' },
        category: 'home'
    },
    {
        id: 'vid3',
        youtubeId: 'oHg5SJYRHA0',
        title: { en: 'Solar Panels for Rural Homes', te: 'గ్రామీణ ఇళ్ళకు సోలార్ ప్యానల్స్', hi: 'ग्रामीण घरों के लिए सोलर पैनल' },
        description: { en: 'Complete guide to installing solar panels with government subsidies', te: 'ప్రభుత్వ సబ్సిడీలతో సోలార్ ప్యానల్స్ ఇన్‌స్టాల్ చేయడానికి పూర్తి గైడ్', hi: 'सरकारी सब्सिडी के साथ सोलर पैनल लगाने की पूरी गाइड' },
        category: 'solar'
    },
    {
        id: 'vid4',
        youtubeId: 'YE7VzlLtp-4',
        title: { en: 'Drip Irrigation Setup Guide', te: 'బిందు సేద్యం సెటప్ గైడ్', hi: 'ड्रिप सिंचाई सेटअप गाइड' },
        description: { en: 'How drip irrigation saves water and electricity on your farm', te: 'మీ పొలంలో బిందు సేద్యం నీరు మరియు విద్యుత్‌ను ఎలా ఆదా చేస్తుంది', hi: 'ड्रिप सिंचाई आपके खेत में पानी और बिजली कैसे बचाती है' },
        category: 'farm'
    },
    {
        id: 'vid5',
        youtubeId: 'L_LUpnjgPso',
        title: { en: 'Energy Efficient Water Pumps', te: 'ఎనర్జీ ఎఫిషియెంట్ వాటర్ పంపులు', hi: 'ऊर्जा कुशल पानी पंप' },
        description: { en: 'Choosing the right pump for your farm to minimize electricity usage', te: 'విద్యుత్ వాడకాన్ని తగ్గించడానికి మీ పొలానికి సరైన పంపును ఎంచుకోవడం', hi: 'बिजली खपत कम करने के लिए सही पंप कैसे चुनें' },
        category: 'farm'
    },
    {
        id: 'vid6',
        youtubeId: 'DGVfaAKLOLo',
        title: { en: 'Understanding Your Electricity Bill', te: 'మీ విద్యుత్ బిల్లును అర్థం చేసుకోవడం', hi: 'अपना बिजली बिल समझें' },
        description: { en: 'Learn to read your electricity bill and identify areas where you can save', te: 'మీ విద్యుత్ బిల్లును చదవడం మరియు ఆదా చేయగల ప్రాంతాలను గుర్తించడం నేర్చుకోండి', hi: 'बिजली बिल पढ़ना सीखें और बचत के क्षेत्र पहचानें' },
        category: 'home'
    },
    {
        id: 'vid7',
        youtubeId: '3aVwzJQxzHk',
        title: { en: 'Solar Water Heater Installation', te: 'సోలార్ వాటర్ హీటర్ ఇన్‌స్టాలేషన్', hi: 'सोलर वॉटर हीटर इंस्टॉलेशन' },
        description: { en: 'Step-by-step guide to install a solar water heater at your home', te: 'మీ ఇంటిలో సోలార్ వాటర్ హీటర్ ఇన్‌స్టాల్ చేయడానికి దశల వారీ గైడ్', hi: 'घर पर सोलर वॉटर हीटर लगाने की स्टेप-बाय-स्टेप गाइड' },
        category: 'solar'
    },
    {
        id: 'vid8',
        youtubeId: 'QdddOLAhzMQ',
        title: { en: 'Seasonal Electricity Saving Tips', te: 'సీజనల్ విద్యుత్ ఆదా చిట్కాలు', hi: 'मौसमी बिजली बचत टिप्स' },
        description: { en: 'How to save electricity during summer, monsoon, and winter seasons', te: 'వేసవి, వర్షాకాలం మరియు శీతాకాలంలో విద్యుత్ ఎలా ఆదా చేయాలి', hi: 'गर्मी, बारिश और सर्दी में बिजली कैसे बचाएं' },
        category: 'seasonal'
    }
];

const categoryColors = {
    home: '#10b981',
    solar: '#f59e0b',
    farm: '#3b82f6',
    seasonal: '#8b5cf6'
};

export default function Videos() {
    const { t, lang } = useLanguage();

    return (
        <div className="page videos-page">
            <div className="page-header">
                <h1>{t('videos_title')}</h1>
                <p>{t('videos_subtitle')}</p>
            </div>

            <div className="videos-grid">
                {videos.map((video, index) => (
                    <div key={video.id} className="video-card" style={{ animationDelay: `${index * 0.08}s` }}>
                        <div className="video-thumbnail">
                            <img
                                src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                                alt={video.title[lang] || video.title['en']}
                                loading="lazy"
                            />
                            <div className="video-play-overlay">
                                <div className="play-btn">▶</div>
                            </div>
                            <span className="video-category" style={{ background: categoryColors[video.category] || '#6b7280' }}>
                                {video.category}
                            </span>
                        </div>
                        <div className="video-info">
                            <h3>{video.title[lang] || video.title['en']}</h3>
                            <p>{video.description[lang] || video.description['en']}</p>
                            <a
                                href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="watch-btn"
                            >
                                {t('videos_watch')} →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
