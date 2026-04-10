import { useLanguage } from '../i18n/LanguageContext';
import { useState } from 'react';
import { HiLightBulb, HiTv, HiWrenchScrewdriver, HiSun, HiMagnifyingGlass } from 'react-icons/hi2';
import { GiFarmer, GiElectric } from 'react-icons/gi';

const tipsData = [
    {
        category: 'lighting',
        icon: <HiLightBulb />,
        title: { en: 'Switch to LED Bulbs', te: 'LED బల్బులకు మారండి', hi: 'LED बल्ब लगाएं' },
        description: {
            en: 'Replace all incandescent and CFL bulbs with LED lights. LEDs use 75% less energy and last up to 25 times longer. A single LED bulb can save ₹500/year.',
            te: 'అన్ని ఇన్‌కాండసెంట్ మరియు CFL బల్బులను LED లైట్లతో భర్తీ చేయండి. LEDలు 75% తక్కువ శక్తిని ఉపయోగిస్తాయి. ఒక LED బల్బ్ సంవత్సరానికి ₹500 ఆదా చేయగలదు.',
            hi: 'सभी पुराने बल्बों को LED लाइट से बदलें। LED 75% कम ऊर्जा इस्तेमाल करती हैं। एक LED बल्ब साल में ₹500 बचा सकता है।'
        },
        savings: '₹500-2000/year'
    },
    {
        category: 'lighting',
        icon: <HiSun />,
        title: { en: 'Use Natural Light', te: 'సహజ కాంతిని ఉపయోగించండి', hi: 'प्राकृतिक रोशनी का उपयोग करें' },
        description: {
            en: 'Keep windows clean and curtains open during daytime. Paint walls with light colors to reflect sunlight. Consider installing skylights or transparent roof sheets.',
            te: 'పగటిపూట కిటికీలను శుభ్రంగా ఉంచండి మరియు కర్టెన్లను తెరిచి ఉంచండి. సూర్యరశ్మిని ప్రతిబింబించడానికి గోడలకు తేలికపాటి రంగులతో పెయింట్ చేయండి.',
            hi: 'दिन में खिड़कियां साफ रखें और पर्दे खुले रखें। दीवारों पर हल्के रंग का पेंट करें।'
        },
        savings: '₹200-500/year'
    },
    {
        category: 'appliances',
        icon: <HiTv />,
        title: { en: 'Smart Appliance Usage', te: 'స్మార్ట్ ఉపకరణ వాడకం', hi: 'स्मार्ट उपकरण उपयोग' },
        description: {
            en: 'Always buy BEE 5-star rated appliances. Unplug devices when not in use — standby power accounts for 5-10% of household electricity. Use timers for water heaters.',
            te: 'ఎల్లప్పుడూ BEE 5-స్టార్ రేటెడ్ ఉపకరణాలను కొనండి. ఉపయోగించనప్పుడు పరికరాలను అన్‌ప్లగ్ చేయండి — స్టాండ్‌బై పవర్ 5-10% విద్యుత్‌ను ఖర్చు చేస్తుంది.',
            hi: 'हमेशा BEE 5-स्टार रेटेड उपकरण खरीदें। उपयोग में न होने पर प्लग निकालें — स्टैंडबाय पावर 5-10% बिजली खपत करती है।'
        },
        savings: '₹1000-3000/year'
    },
    {
        category: 'appliances',
        icon: <GiElectric />,
        title: { en: 'Efficient Cooking', te: 'సమర్థవంతమైన వంట', hi: 'कुशल खाना पकाना' },
        description: {
            en: 'Use pressure cookers to reduce cooking time by 70%. Cover pots while cooking. Use the right-sized burner for your pots. Soak lentils and beans before cooking.',
            te: 'వంట సమయాన్ని 70% తగ్గించడానికి ప్రెషర్ కుక్కర్లను ఉపయోగించండి. వంట చేసేటప్పుడు గిన్నెలను మూయండి.',
            hi: 'खाना पकाने का समय 70% कम करने के लिए प्रेशर कुकर इस्तेमाल करें। खाना पकाते समय बर्तन ढकें।'
        },
        savings: '₹300-800/year'
    },
    {
        category: 'wiring',
        icon: <HiWrenchScrewdriver />,
        title: { en: 'Fix Faulty Wiring', te: 'లోపభూయిష్ట వైరింగ్‌ను సరిచేయండి', hi: 'खराब वायरिंग ठीक करें' },
        description: {
            en: 'Old or damaged wiring causes electricity leakage and fire hazards. Get a certified electrician to inspect your home wiring. Replace aluminium wiring with copper for 20% better efficiency.',
            te: 'పాత లేదా దెబ్బతిన్న వైరింగ్ విద్యుత్ లీకేజ్ మరియు అగ్ని ప్రమాదాలకు కారణమవుతుంది. సర్టిఫైడ్ ఎలక్ట్రీషియన్‌ను పిలిపించండి.',
            hi: 'पुरानी या क्षतिग्रस्त वायरिंग बिजली लीकेज और आग का खतरा बनाती है। प्रमाणित इलेक्ट्रीशियन से जांच कराएं।'
        },
        savings: '₹500-1500/year'
    },
    {
        category: 'wiring',
        icon: <HiWrenchScrewdriver />,
        title: { en: 'Proper Earthing', te: 'సరైన ఎర్తింగ్', hi: 'उचित अर्थिंग' },
        description: {
            en: 'Ensure proper earthing/grounding in your home. Poor earthing causes appliances to work harder, consuming more electricity. It also prevents electric shocks.',
            te: 'మీ ఇంటిలో సరైన ఎర్తింగ్/గ్రౌండింగ్ ఉండేలా చూసుకోండి. పేలవమైన ఎర్తింగ్ వల్ల ఉపకరణాలు ఎక్కువ విద్యుత్‌ను వినియోగిస్తాయి.',
            hi: 'अपने घर में उचित अर्थिंग/ग्राउंडिंग सुनिश्चित करें। खराब अर्थिंग से उपकरण अधिक बिजली खपत करते हैं।'
        },
        savings: '₹200-600/year'
    },
    {
        category: 'farming',
        icon: <GiFarmer />,
        title: { en: 'Efficient Water Pumps', te: 'సమర్థవంతమైన నీటి పంపులు', hi: 'कुशल पानी पंप' },
        description: {
            en: 'Replace old water pumps with BEE-rated energy-efficient pumps. Use drip irrigation instead of flood irrigation to reduce pumping time by up to 60%. Maintain pumps regularly.',
            te: 'పాత నీటి పంపులను BEE-రేటెడ్ ఎనర్జీ-ఎఫిషియెంట్ పంపులతో భర్తీ చేయండి. వరద సేద్యానికి బదులుగా బిందు సేద్యం ఉపయోగించండి.',
            hi: 'पुराने पंपों को BEE-रेटेड ऊर्जा-कुशल पंपों से बदलें। बाढ़ सिंचाई के बजाय ड्रिप सिंचाई उपयोग करें।'
        },
        savings: '₹2000-5000/year'
    },
    {
        category: 'farming',
        icon: <GiFarmer />,
        title: { en: 'Schedule Farm Equipment', te: 'వ్యవసాయ పరికరాలను షెడ్యూల్ చేయండి', hi: 'खेती उपकरण शेड्यूल करें' },
        description: {
            en: 'Run motors and farm equipment during off-peak hours for lower electricity rates. Use timers and automated controllers. Group irrigation schedules with neighboring farmers.',
            te: 'తక్కువ విద్యుత్ రేట్ల కోసం ఆఫ్-పీక్ గంటలలో మోటార్లు మరియు వ్యవసాయ పరికరాలను నడపండి.',
            hi: 'कम बिजली दरों के लिए ऑफ-पीक घंटों में मोटर और खेती उपकरण चलाएं।'
        },
        savings: '₹1500-4000/year'
    },
    {
        category: 'solar',
        icon: <HiSun />,
        title: { en: 'Solar Water Heater', te: 'సోలార్ వాటర్ హీటర్', hi: 'सोलर वॉटर हीटर' },
        description: {
            en: 'Install a solar water heater — government subsidies make them very affordable (40-60% subsidy). A 100-liter system saves ₹3000-5000/year and pays for itself in 2-3 years.',
            te: 'సోలార్ వాటర్ హీటర్ ఇన్‌స్టాల్ చేయండి — ప్రభుత్వ సబ్సిడీలు వాటిని చాలా సరసమైన ధరకు (40-60% సబ్సిడీ) అందిస్తాయి.',
            hi: 'सोलर वॉटर हीटर लगाएं — सरकारी सब्सिडी (40-60%) से ये बहुत सस्ते मिलते हैं।'
        },
        savings: '₹3000-5000/year'
    },
    {
        category: 'solar',
        icon: <HiSun />,
        title: { en: 'Solar Rooftop Panels', te: 'సోలార్ రూఫ్‌టాప్ ప్యానల్స్', hi: 'सोलर रूफटॉप पैनल' },
        description: {
            en: 'Install solar panels under PM Surya Ghar Yojana — get up to ₹78,000 subsidy for 3kW system. Generate your own electricity and sell excess back to the grid!',
            te: 'PM సూర్య ఘర్ యోజన కింద సోలార్ ప్యానల్స్ ఇన్‌స్టాల్ చేయండి — 3kW సిస్టమ్‌కు ₹78,000 వరకు సబ్సిడీ పొందండి.',
            hi: 'PM सूर्य घर योजना के तहत सोलर पैनल लगाएं — 3kW सिस्टम पर ₹78,000 तक सब्सिडी पाएं।'
        },
        savings: '₹5000-15000/year'
    }
];

const categories = ['all', 'lighting', 'appliances', 'wiring', 'farming', 'solar'];

export default function Tips() {
    const { t, lang } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = tipsData.filter(tip => {
        const matchCategory = activeCategory === 'all' || tip.category === activeCategory;
        const matchSearch = searchQuery === '' ||
            tip.title[lang]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tip.title['en']?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tip.description[lang]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tip.description['en']?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    const getCategoryLabel = (cat) => {
        const map = {
            all: t('tips_all'),
            lighting: t('tips_lighting'),
            appliances: t('tips_appliances'),
            wiring: t('tips_wiring'),
            farming: t('tips_farming'),
            solar: t('tips_solar')
        };
        return map[cat] || cat;
    };

    return (
        <div className="page tips-page">
            <div className="page-header">
                <h1>{t('tips_title')}</h1>
                <p>{t('tips_subtitle')}</p>
            </div>

            {/* Search */}
            <div className="search-bar">
                <HiMagnifyingGlass className="search-icon" />
                <input
                    type="text"
                    placeholder={t('tips_search')}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Category Filter */}
            <div className="category-tabs">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {getCategoryLabel(cat)}
                    </button>
                ))}
            </div>

            {/* Tips List */}
            <div className="tips-grid">
                {filtered.map((tip, index) => (
                    <div key={index} className="tip-card" style={{ animationDelay: `${index * 0.05}s` }}>
                        <div className="tip-card-header">
                            <span className="tip-card-icon">{tip.icon}</span>
                            <span className="tip-category-badge">{getCategoryLabel(tip.category)}</span>
                        </div>
                        <h3>{tip.title[lang] || tip.title['en']}</h3>
                        <p>{tip.description[lang] || tip.description['en']}</p>
                        <div className="tip-savings">
                            <span className="savings-label">{t('tips_savings')}</span>
                            <span className="savings-value">{tip.savings}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
