import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Authpage from "./pages/Authpage/Authpage";
import PageLayouts from "./Layouts/PageLayouts/PageLayouts";
import "./index.css";
import Onboardingpage from "./pages/Onboardingpage/Onboardingpage";
import Profilepage from "./pages/Profilepage/Profilepage";
import Searchpage from "./pages/Searchpage/Searchpage";
import Crewpage from "./pages/Crewpage/Crewpage";

function App() {
  return (
    <PageLayouts>
      <Routes>
        <Route path="/" element={<Authpage />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/onboarding" element={<Onboardingpage />} />
        <Route path="/search" element={<Searchpage />} />
        <Route path="/:username" element={<Profilepage />} />
        <Route path="/:crewid" element={<Crewpage />} />
      </Routes>
    </PageLayouts>
  );
}

export default App;
