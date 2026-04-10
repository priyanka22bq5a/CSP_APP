import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tips from './pages/Tips';
import Videos from './pages/Videos';
import UsageTracker from './pages/UsageTracker';
import Recommendations from './pages/Recommendations';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="tips" element={<Tips />} />
            <Route path="videos" element={<Videos />} />
            <Route path="tracker" element={<UsageTracker />} />
            <Route path="recommendations" element={<Recommendations />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
