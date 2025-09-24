import { Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import MainPage from "./pages/MainPage";

const App = () => {
  document.documentElement.classList.add("dark");

  return (
    <Routes>
      <Route element={<MainPage />}>
        <Route path="/" element={<ProductsPage/>} />
      </Route>
    </Routes>
  );
};

export default App;
