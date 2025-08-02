import { Routes, Route } from "react-router-dom";
import "./global.scss";
import { CONSTANTS } from "./utils/constants.utils";
import { SignUpPage } from "./pages/SignUp";
import { SignInPage } from "./pages/SignIn";
import { Dashboard } from "./pages/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { useAuthCheck } from "./hooks/useAuthCheck";
import TicTacToe from "./pages/TicTacToe";

function App() {
  // Check authentication status on app load
  useAuthCheck();

  return (
    <div className="app">
      <Routes>
        <Route path={CONSTANTS.SIGN_UP_PAGE} element={<SignUpPage />} />
        <Route path={CONSTANTS.SIGN_IN_PAGE} element={<SignInPage />} />
        <Route
          path={CONSTANTS.APP_PAGE}
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tic-tac-toe"
          element={
            <ProtectedRoute>
              <TicTacToe />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;

