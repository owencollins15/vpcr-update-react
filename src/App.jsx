import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { CustomButton } from "./components/CustomButton";

//lazy load routes
const PositionList = lazy(() => import("./components/PositionSelection"));
const UserCreation = lazy(() => import("./components/UserCreation"));
const PositionSetup = lazy(() => import("./components/PositionSetup"));

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Welcome to the admin home page</h1>
      <CustomButton
        label="View Positions"
        handleClick={() => navigate("/positions")}
      />
      <CustomButton
        label="User Creation"
        handleClick={() => navigate("/create-user")}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loadingl...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/positions" element={<PositionList />} />
          <Route path="/create-user" element={<UserCreation />} />
          <Route path="/position/:id/setup" element={<PositionSetup />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
