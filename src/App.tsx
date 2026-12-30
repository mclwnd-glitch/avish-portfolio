import React, { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { DesignerModeProvider } from './context/DesignerModeContext';
import { CursorProvider } from './context/CursorContext';
import { Layout } from './components/layout/Layout';
import { PageLoader } from './components/ui/PageLoader';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';

export const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <DesignerModeProvider>
      <CursorProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          {!loaded && <PageLoader onComplete={handleLoadComplete} />}
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<CaseStudyPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </CursorProvider>
    </DesignerModeProvider>
  );
};

export default App;
