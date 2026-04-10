import { useLanguage } from '../i18n/LanguageContext';
import { useState, useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { HiTrash, HiPlus, HiInformationCircle } from 'react-icons/hi2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

export default function UsageTracker() {
    const { t } = useLanguage();
    const [entries, setEntries] = useState(() => {
        const saved = localStorage.getItem('ecosaver-usage');
        return saved ? JSON.parse(saved) : [];
    });
    const [month, setMonth] = useState('');
    const [units, setUnits] = useState('');
    const [bill, setBill] = useState('');

    useEffect(() => {
        localStorage.setItem('ecosaver-usage', JSON.stringify(entries));
    }, [entries]);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!month || !units) return;
        const newEntry = {
            id: Date.now(),
            month,
            units: parseFloat(units),
            bill: parseFloat(bill) || 0
        };
        setEntries(prev => [...prev, newEntry].sort((a, b) => a.month.localeCompare(b.month)));
        setMonth('');
        setUnits('');
        setBill('');
    };

    const handleDelete = (id) => {
        setEntries(prev => prev.filter(e => e.id !== id));
    };

    const chartData = {
        labels: entries.map(e => e.month),
        datasets: [
            {
                label: t('tracker_units'),
                data: entries.map(e => e.units),
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
            },
            {
                label: t('tracker_bill'),
                data: entries.map(e => e.bill),
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#f59e0b',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: '#94a3b8',
                    font: { family: 'Inter, sans-serif', size: 12 },
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 20,
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#e2e8f0',
                bodyColor: '#94a3b8',
                borderColor: '#334155',
                borderWidth: 1,
                cornerRadius: 12,
                padding: 12,
            }
        },
        scales: {
            x: {
                grid: { color: 'rgba(148,163,184,0.08)' },
                ticks: { color: '#94a3b8', font: { family: 'Inter, sans-serif' } }
            },
            y: {
                grid: { color: 'rgba(148,163,184,0.08)' },
                ticks: { color: '#94a3b8', font: { family: 'Inter, sans-serif' } }
            }
        }
    };

    return (
        <div className="page tracker-page">
            <div className="page-header">
                <h1>{t('tracker_title')}</h1>
                <p>{t('tracker_subtitle')}</p>
            </div>

            {/* Add Entry Form */}
            <form className="tracker-form" onSubmit={handleAdd}>
                <div className="form-group">
                    <label>{t('tracker_month')}</label>
                    <input type="month" value={month} onChange={e => setMonth(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>{t('tracker_units')}</label>
                    <input type="number" min="0" step="0.1" value={units} onChange={e => setUnits(e.target.value)} placeholder="e.g. 150" required />
                </div>
                <div className="form-group">
                    <label>{t('tracker_bill')}</label>
                    <input type="number" min="0" step="1" value={bill} onChange={e => setBill(e.target.value)} placeholder="e.g. 800" />
                </div>
                <button type="submit" className="btn-primary">
                    <HiPlus /> {t('tracker_add')}
                </button>
            </form>

            {/* Info Banner */}
            <div className="info-banner">
                <HiInformationCircle />
                <span>{t('tracker_avg_comparison')}</span>
            </div>

            {entries.length > 0 ? (
                <>
                    {/* Chart */}
                    <div className="chart-container">
                        <h2>{t('tracker_chart_title')}</h2>
                        <div className="chart-wrapper">
                            <Line data={chartData} options={chartOptions} />
                        </div>
                    </div>

                    {/* History Table */}
                    <div className="tracker-history">
                        <h2>{t('tracker_history')}</h2>
                        <div className="history-table-wrapper">
                            <table className="history-table">
                                <thead>
                                    <tr>
                                        <th>{t('tracker_month')}</th>
                                        <th>{t('tracker_units')}</th>
                                        <th>{t('tracker_bill')}</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {entries.map(entry => (
                                        <tr key={entry.id}>
                                            <td>{entry.month}</td>
                                            <td>{entry.units} kWh</td>
                                            <td>₹{entry.bill}</td>
                                            <td>
                                                <button className="btn-delete" onClick={() => handleDelete(entry.id)} title={t('delete')}>
                                                    <HiTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">📊</div>
                    <p>{t('tracker_no_data')}</p>
                </div>
            )}
        </div>
    );
}
