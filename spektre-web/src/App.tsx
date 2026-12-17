import { Route, Routes } from "react-router-dom";

import { routes } from "./routes";
import { Layout } from "./layout/Layout";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {routes.map((r) => (
          <Route path={r.path} element={r.element} id={r.id} />
        ))}
      </Route>
    </Routes>
  );
}

export default App;
