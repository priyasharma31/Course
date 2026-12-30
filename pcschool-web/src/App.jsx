import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import CurriculumPage from './pages/CurriculumPage.jsx';
import CollegesFeesPage from './pages/CollegesFeesPage.jsx';
import AdmissionsPage from './pages/AdmissionsPage.jsx';
import CareersSalaryPage from './pages/CareersSalaryPage.jsx';
import HigherStudiesPage from './pages/HigherStudiesPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/courses/btech-cse" replace />} />
      <Route path="/courses/btech-cse" element={<Layout />}>
        <Route index element={<OverviewPage />} />
        <Route path="curriculum" element={<CurriculumPage />} />
        <Route path="colleges" element={<CollegesFeesPage />} />
        <Route path="admissions" element={<AdmissionsPage />} />
        <Route path="careers" element={<CareersSalaryPage />} />
        <Route path="higher-studies" element={<HigherStudiesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/courses/btech-cse" replace />} />
    </Routes>
  );
}
