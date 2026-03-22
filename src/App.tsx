import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SeriesPage from './pages/SeriesPage';
import EpisodePage from './pages/EpisodePage';
import WorkoutPage from './pages/WorkoutPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/series/:seriesId" element={<SeriesPage />} />
        <Route path="/series/:seriesId/episode/:episodeId" element={<EpisodePage />} />
        <Route path="/workout/:episodeId" element={<WorkoutPage />} />
      </Route>
    </Routes>
  );
}
