import "./App.css";
import Button from "./components/Button.jsx";
import Alert from "./components/Alert.jsx";
import frownIcon from "./assets/frown.svg";
import triangleIcon from "./assets/alert-triangle.svg";
import infoIcon from "./assets/alert-circle.svg";
import checkIcon from "./assets/check-circle.svg";

const iconStyle = { width: "20px", height: "20px" };

const alertItems = [
  {
    type: "error",
    message: "This is error alert box",
    icon: frownIcon,
    alt: "frown icon",
  },
  {
    type: "warning",
    message: "This is warning alert box",
    icon: triangleIcon,
    alt: "alert triangle icon",
  },
  {
    type: "info",
    message: "This is info alert box",
    icon: infoIcon,
    alt: "alert info icon",
  },
  {
    type: "success",
    message: "This is success alert box",
    icon: checkIcon,
    alt: "check circle icon",
  },
];

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button type="primary" message="Primary" />
        <Button type="secondary" message="Secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        {alertItems.map(({ type, message, icon, alt }) => (
          <Alert
            key={type}
            type={type}
            message={message}
            logo={<img src={icon} alt={alt} style={iconStyle} />}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
