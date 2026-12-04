
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Login Page</h2>

      <button onClick={() => navigate("/dashboard")}>
        Login
      </button>
      <button onClick={() => navigate("/home")}>
        Home
      </button>
    </div>
  );
}

function Dashboard() {
  return <h1>Welcome to Dashboard</h1>;
}
function Home() {
  return <h1>Welcome to Home</h1>;
}
function RApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RApp;
