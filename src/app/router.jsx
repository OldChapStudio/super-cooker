import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import NewRecipe from "../pages/NewRecipe";
import RecipeDetail from "../pages/RecipeDetail";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Accueil */}
        <Route path="/" element={<Home />} />

        {/* Ajouter une recette */}
        <Route path="/recipe/new" element={<NewRecipe />} />

        {/* Fiche recette dynamique */}
        <Route path="/recipe/:id" element={<RecipeDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
