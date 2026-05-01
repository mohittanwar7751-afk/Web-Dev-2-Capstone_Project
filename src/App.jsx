
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import List from "./pages/List";
import Profile from "./pages/Profile";
import MovieDetail from "./pages/MovieDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/movies/:id" element={<MovieDetail />} />
      <Route path="/list" element={<List />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}