import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import ButtonPage from "./pages/ButtonPage";
import AlertPage from "./pages/AlertPage";

const navStyle = {
	display: "flex",
	gap: "24px",
	padding: "16px 24px",
	borderBottom: "1px solid #ddd",
	marginBottom: "24px",
};

const linkStyle = {
	textDecoration: "none",
	fontSize: "15px",
	color: "#074EE8",
	fontWeight: "bold",
};

function App() {
	return (
		<BrowserRouter>
			<div className="App">
				<nav style={navStyle}>
					<Link to="/button" style={linkStyle}>Button</Link>
					<Link to="/alert" style={linkStyle}>Alert</Link>
				</nav>
				<Routes>
					<Route path="/button" element={<ButtonPage />} />
					<Route path="/alert" element={<AlertPage />} />
				</Routes>
			</div>
		</BrowserRouter>
	);
}

export default App;
