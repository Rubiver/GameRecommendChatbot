import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from 'react-router-dom';
import MainLayout from "../components/MainLayout.js";
import HomePage from '../pages/HomePage/HomePage.js';
import ScriptPage from '../pages/ScriptPage/ScriptPage.js';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage.js';
import GameRecommendPage from "../pages/GameRecommendPage/GameRecommendPage.js";

function AppRoutes() { 
  return (
    <Routes>
        <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/script" element={<ScriptPage />} />
            <Route path="/game-recommend" element={<GameRecommendPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;