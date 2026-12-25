import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AcademyProvider } from './context/AcademyContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { HistoryDetailPage, HistoryListPage } from './pages/HistoryPages';
import { GenreDetailPage, GenresListPage } from './pages/GenresPages';
import { MovementDetailPage, MovementsListPage } from './pages/MovementsPages';
import { CountriesListPage, CountryDetailPage } from './pages/CountriesPages';
import { DirectorDetailPage, DirectorsListPage } from './pages/DirectorsPages';
import { WorkDetailPage, WorksListPage } from './pages/WorksPages';
import { KoreaPage } from './pages/KoreaPage';
import { LanguageDetailPage, LanguageListPage } from './pages/LanguagePages';
import { IndustryDetailPage, IndustryListPage } from './pages/IndustryPages';
import { CourseDetailPage, CoursesListPage } from './pages/CoursesPages';
import { AtlasPage } from './pages/AtlasPage';
import { LibraryPage } from './pages/LibraryPage';
import { SearchPage } from './pages/SearchPage';

export const App: React.FC = () => {
  return (
    <AcademyProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="history" element={<HistoryListPage />} />
            <Route path="history/:chapterId" element={<HistoryDetailPage />} />
            <Route path="genres" element={<GenresListPage />} />
            <Route path="genres/:genreId" element={<GenreDetailPage />} />
            <Route path="movements" element={<MovementsListPage />} />
            <Route path="movements/:movementId" element={<MovementDetailPage />} />
            <Route path="countries" element={<CountriesListPage />} />
            <Route path="countries/:countryId" element={<CountryDetailPage />} />
            <Route path="directors" element={<DirectorsListPage />} />
            <Route path="directors/:directorId" element={<DirectorDetailPage />} />
            <Route path="works" element={<WorksListPage />} />
            <Route path="works/:workId" element={<WorkDetailPage />} />
            <Route path="korea" element={<KoreaPage />} />
            <Route path="language" element={<LanguageListPage />} />
            <Route path="language/:lessonId" element={<LanguageDetailPage />} />
            <Route path="industry" element={<IndustryListPage />} />
            <Route path="industry/:industryId" element={<IndustryDetailPage />} />
            <Route path="courses" element={<CoursesListPage />} />
            <Route path="courses/:courseId" element={<CourseDetailPage />} />
            <Route path="atlas" element={<AtlasPage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AcademyProvider>
  );
};

export default App;
