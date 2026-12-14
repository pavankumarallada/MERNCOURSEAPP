import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import CourseDetailsPage from "./pages/CourseDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/course/:id"
          element={<CourseDetailsPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;