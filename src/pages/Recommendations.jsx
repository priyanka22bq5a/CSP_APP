import { useLanguage } from '../i18n/LanguageContext';
import { useState } from 'react';
import { HiSparkles, HiArrowPath, HiCheckCircle } from 'react-icons/hi2';

const applianceOptions = [
    { id: 'fan', label: { en: 'Ceiling Fans', te: 'సీలింగ్ ఫ్యాన్‌లు', hi: 'सीलिंग पंखे' } },
    { id: 'tv', label: { en: 'Television', te: 'టెలివిజన్', hi: 'टेलीविजन' } },
    { id: 'fridge', label: { en: 'Refrigerator', te: 'రిఫ్రిజిరేటర్', hi: 'रेफ्रिजरेटर' } },
    { id: 'ac', label: { en: 'Air Conditioner / Cooler', te: 'ఏసి / కూలర్', hi: 'एसी / कूलर' } },
    { id: 'washer', label: { en: 'Washing Machine', te: 'వాషింగ్ మెషీన్', hi: 'वॉशिंग मशीन' } },
    { id: 'heater', label: { en: 'Water Heater (Geyser)', te: 'వాటర్ హీటర్ (గీజర్)', hi: 'वॉटर हीटर (गीजर)' } },
    { id: 'iron', label: { en: 'Electric Iron', te: 'ఎలక్ట్రిక్ ఐరన్', hi: 'इलेक्ट्रिक आयरन' } },
    { id: 'mixer', label: { en: 'Mixer / Grinder', te: 'మిక్సర్ / గ్రైండర్', hi: 'मिक्सर / ग्राइंडर' } },
];

const farmEquipmentOptions = [
    { id: 'pump', label: { en: 'Water Pump / Motor', te: 'నీటి పంప్ / మోటార్', hi: 'पानी पंप / मोटर' } },
    { id: 'thresher', label: { en: 'Thresher', te: 'థ్రెషర్', hi: 'थ्रेशर' } },
    { id: 'chaff', label: { en: 'Chaff Cutter', te: 'చాఫ్ కట్టర్', hi: 'चाफ कटर' } },
    { id: 'milking', label: { en: 'Milking Machine', te: 'పాలు పిండే యంత్రం', hi: 'दूध निकालने की मशीन' } },
];

function generateRecommendations(householdSize, appliances, farmEquipment, lang) {
    const recs = [];

    // General recommendations based on household size
    if (householdSize > 4) {
        recs.push({
            title: { en: 'Optimize for Large Family', te: 'పెద్ద కుటుంబం కోసం ఆప్టిమైజ్ చేయండి', hi: 'बड़े परिवार के लिए अनुकूलित करें' },
            description: { en: 'With a larger family, consider installing a solar panel system. PM Surya Ghar Yojana offers up to ₹78,000 subsidy. This will significantly reduce your electricity costs.', te: 'పెద్ద కుటుంబంతో సోలార్ ప్యానల్ సిస్టమ్ ఇన్‌స్టాల్ చేయడం ఆలోచించండి. PM సూర్య ఘర్ యోజన ₹78,000 వరకు సబ్సిడీ అందిస్తుంది.', hi: 'बड़े परिवार के साथ सोलर पैनल सिस्टम लगाने पर विचार करें। PM सूर्य घर योजना ₹78,000 तक सब्सिडी देती है।' },
            priority: 'high',
            savings: '₹5,000-15,000/year'
        });
    }

    // Appliance-specific recommendations
    if (appliances.includes('fan')) {
        recs.push({
            title: { en: 'Switch to BLDC Fans', te: 'BLDC ఫ్యాన్‌లకు మారండి', hi: 'BLDC पंखे लगाएं' },
            description: { en: 'BLDC (Brushless DC) fans consume only 28-35 watts compared to 75 watts for regular fans. For a family with multiple fans, this alone can save ₹2,000-4,000/year.', te: 'BLDC ఫ్యాన్‌లు సాధారణ ఫ్యాన్‌ల 75 వాట్ల కంటే 28-35 వాట్లు మాత్రమే వినియోగిస్తాయి.', hi: 'BLDC पंखे सामान्य पंखों के 75 वॉट की तुलना में केवल 28-35 वॉट खपत करते हैं।' },
            priority: 'high',
            savings: '₹2,000-4,000/year'
        });
    }

    if (appliances.includes('ac')) {
        recs.push({
            title: { en: 'AC/Cooler Optimization', te: 'AC/కూలర్ ఆప్టిమైజేషన్', hi: 'AC/कूलर अनुकूलन' },
            description: { en: 'Set AC to 24°C (saves 6% per degree above 22°C). Clean filters monthly. Use curtains/blinds to block direct sunlight. Consider an inverter AC which uses 30-50% less energy.', te: 'ACని 24°Cకి సెట్ చేయండి (22°C పైన ప్రతి డిగ్రీకి 6% ఆదా). ఫిల్టర్లను నెలవారీ శుభ్రం చేయండి.', hi: 'AC को 24°C पर सेट करें (22°C से ऊपर हर डिग्री पर 6% बचत)। फिल्टर मासिक साफ करें।' },
            priority: 'high',
            savings: '₹3,000-8,000/year'
        });
    }

    if (appliances.includes('fridge')) {
        recs.push({
            title: { en: 'Refrigerator Efficiency', te: 'రిఫ్రిజిరేటర్ సామర్థ్యం', hi: 'रेफ्रिजरेटर दक्षता' },
            description: { en: 'Keep the fridge at 3-4°C and freezer at -18°C. Don\'t keep the door open long. Ensure 10cm gap behind the fridge for ventilation. Defrost regularly if not frost-free.', te: 'ఫ్రిడ్జ్‌ను 3-4°C మరియు ఫ్రీజర్‌ను -18°Cలో ఉంచండి. తలుపును ఎక్కువసేపు తెరిచి ఉంచకండి.', hi: 'फ्रिज को 3-4°C और फ्रीजर को -18°C पर रखें। दरवाजा ज्यादा देर खुला न रखें।' },
            priority: 'medium',
            savings: '₹800-1,500/year'
        });
    }

    if (appliances.includes('heater')) {
        recs.push({
            title: { en: 'Replace Geyser with Solar Heater', te: 'గీజర్‌ను సోలార్ హీటర్‌తో భర్తీ చేయండి', hi: 'गीजर को सोलर हीटर से बदलें' },
            description: { en: 'A solar water heater can replace your electric geyser entirely. With 40-60% government subsidy, it pays for itself in 2-3 years and then gives free hot water for 15+ years.', te: 'సోలార్ వాటర్ హీటర్ మీ ఎలక్ట్రిక్ గీజర్‌ను పూర్తిగా భర్తీ చేయగలదు. 40-60% సబ్సిడీతో 2-3 సంవత్సరాలలో తిరిగి చెల్లిస్తుంది.', hi: 'सोलर वॉटर हीटर आपके इलेक्ट्रिक गीजर को पूरी तरह बदल सकता है। 40-60% सब्सिडी के साथ 2-3 साल में पैसा वसूल हो जाता है।' },
            priority: 'high',
            savings: '₹3,000-5,000/year'
        });
    }

    if (appliances.includes('washer')) {
        recs.push({
            title: { en: 'Wash Full Loads Only', te: 'పూర్తి లోడ్లు మాత్రమే వాష్ చేయండి', hi: 'केवल पूरा लोड धोएं' },
            description: { en: 'Always run your washing machine with a full load. Use cold water when possible — heating water accounts for 90% of washing energy. Air-dry clothes instead of using a dryer.', te: 'ఎల్లప్పుడూ పూర్తి లోడ్‌తో వాషింగ్ మెషీన్ నడపండి. వీలైనప్పుడు చల్లటి నీటిని ఉపయోగించండి.', hi: 'हमेशा पूरा लोड होने पर ही वॉशिंग मशीन चलाएं। जब संभव हो ठंडे पानी का उपयोग करें।' },
            priority: 'medium',
            savings: '₹500-1,000/year'
        });
    }

    // Farm equipment recommendations
    if (farmEquipment.includes('pump')) {
        recs.push({
            title: { en: 'Upgrade to BEE-Rated Pump', te: 'BEE-రేటెడ్ పంప్‌కు అప్‌గ్రేడ్ చేయండి', hi: 'BEE-रेटेड पंप में अपग्रेड करें' },
            description: { en: 'Replace old pumps with BEE 5-star rated pumps. Use VFDs (Variable Frequency Drives) for motor control. Switch to drip/sprinkler irrigation to reduce pumping time by 60%.', te: 'పాత పంపులను BEE 5-స్టార్ రేటెడ్ పంపులతో భర్తీ చేయండి. మోటార్ నియంత్రణ కోసం VFDలను ఉపయోగించండి.', hi: 'पुराने पंपों को BEE 5-स्टार रेटेड पंपों से बदलें। मोटर नियंत्रण के लिए VFD उपयोग करें।' },
            priority: 'high',
            savings: '₹3,000-8,000/year'
        });
    }

    if (farmEquipment.length > 0) {
        recs.push({
            title: { en: 'Use Off-Peak Hours', te: 'ఆఫ్-పీక్ గంటలను ఉపయోగించండి', hi: 'ऑफ-पीक घंटों का उपयोग करें' },
            description: { en: 'Run farm equipment during off-peak hours (10 PM to 6 AM) when electricity rates are lower. Schedule irrigation in coordination with neighbors to avoid peak load.', te: 'విద్యుత్ రేట్లు తక్కువగా ఉన్నప్పుడు ఆఫ్-పీక్ గంటలలో (10 PM నుండి 6 AM) వ్యవసాయ పరికరాలను నడపండి.', hi: 'ऑफ-पीक घंटों (10 PM से 6 AM) में खेती उपकरण चलाएं जब बिजली दरें कम होती हैं।' },
            priority: 'medium',
            savings: '₹1,500-4,000/year'
        });
    }

    // Always add LED recommendation
    recs.push({
        title: { en: 'Switch All Lights to LED', te: 'అన్ని లైట్లను LEDకి మార్చండి', hi: 'सभी लाइट्स LED में बदलें' },
        description: { en: 'If you haven\'t already, replace every bulb in your home with LED. Under UJALA scheme, you can buy LED bulbs at subsidized rates of ₹70-80 per bulb.', te: 'ఇంకా చేయకపోతే మీ ఇంటిలోని ప్రతి బల్బ్‌ను LEDతో భర్తీ చేయండి. ఉజాలా పథకం కింద ₹70-80 చొప్పున LED బల్బులు కొనవచ్చు.', hi: 'अगर अभी तक नहीं किया तो हर बल्ब LED में बदलें। उजाला योजना के तहत ₹70-80 में LED बल्ब मिलते हैं।' },
        priority: 'low',
        savings: '₹500-2,000/year'
    });

    return recs;
}

export default function Recommendations() {
    const { t, lang } = useLanguage();
    const [householdSize, setHouseholdSize] = useState('');
    const [appliances, setAppliances] = useState([]);
    const [farmEquipment, setFarmEquipment] = useState([]);
    const [recommendations, setRecommendations] = useState(null);

    const toggleAppliance = (id) => {
        setAppliances(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
    };

    const toggleFarmEquipment = (id) => {
        setFarmEquipment(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
    };

    const handleGenerate = (e) => {
        e.preventDefault();
        const recs = generateRecommendations(parseInt(householdSize) || 1, appliances, farmEquipment, lang);
        setRecommendations(recs);
    };

    const handleReset = () => {
        setHouseholdSize('');
        setAppliances([]);
        setFarmEquipment([]);
        setRecommendations(null);
    };

    const priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };

    return (
        <div className="page recommendations-page">
            <div className="page-header">
                <h1>{t('rec_title')}</h1>
                <p>{t('rec_subtitle')}</p>
            </div>

            {!recommendations ? (
                <form className="rec-form" onSubmit={handleGenerate}>
                    {/* Household Size */}
                    <div className="form-section">
                        <label className="form-label">{t('rec_household_size')}</label>
                        <input
                            type="number"
                            min="1"
                            max="20"
                            value={householdSize}
                            onChange={e => setHouseholdSize(e.target.value)}
                            placeholder={t('rec_household_placeholder')}
                            required
                            className="form-input"
                        />
                    </div>

                    {/* Appliances */}
                    <div className="form-section">
                        <label className="form-label">{t('rec_appliances')}</label>
                        <div className="checkbox-grid">
                            {applianceOptions.map(opt => (
                                <label key={opt.id} className={`checkbox-card ${appliances.includes(opt.id) ? 'checked' : ''}`}>
                                    <input
                                        type="checkbox"
                                        checked={appliances.includes(opt.id)}
                                        onChange={() => toggleAppliance(opt.id)}
                                    />
                                    <span>{opt.label[lang] || opt.label['en']}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Farm Equipment */}
                    <div className="form-section">
                        <label className="form-label">{t('rec_farming_equipment')}</label>
                        <div className="checkbox-grid">
                            {farmEquipmentOptions.map(opt => (
                                <label key={opt.id} className={`checkbox-card ${farmEquipment.includes(opt.id) ? 'checked' : ''}`}>
                                    <input
                                        type="checkbox"
                                        checked={farmEquipment.includes(opt.id)}
                                        onChange={() => toggleFarmEquipment(opt.id)}
                                    />
                                    <span>{opt.label[lang] || opt.label['en']}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className="btn-primary btn-large">
                        <HiSparkles /> {t('rec_generate')}
                    </button>
                </form>
            ) : (
                <div className="rec-results">
                    <div className="rec-results-header">
                        <h2><HiCheckCircle /> {t('rec_your_plan')}</h2>
                        <button className="btn-secondary" onClick={handleReset}>
                            <HiArrowPath /> {t('rec_reset')}
                        </button>
                    </div>

                    <div className="rec-cards">
                        {recommendations.map((rec, index) => (
                            <div
                                key={index}
                                className="rec-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="rec-card-top">
                                    <h3>{rec.title[lang] || rec.title['en']}</h3>
                                    <span className="priority-badge" style={{ background: priorityColors[rec.priority] }}>
                                        {t(`rec_${rec.priority}`)}
                                    </span>
                                </div>
                                <p>{rec.description[lang] || rec.description['en']}</p>
                                <div className="rec-savings">
                                    <span className="savings-label">{t('rec_estimated_savings')}</span>
                                    <span className="savings-value">{rec.savings}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="total-savings-banner">
                        <HiSparkles />
                        <span>
                            {t('rec_estimated_savings')}: ₹{recommendations.reduce((sum, r) => {
                                const match = r.savings.match(/₹([\d,]+)/);
                                return sum + (match ? parseInt(match[1].replace(',', '')) : 0);
                            }, 0).toLocaleString()}+{t('per_month') === '/month' ? '/year' : '/సంవత్సరం'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
