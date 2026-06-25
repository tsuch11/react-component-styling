import Alert from "../components/Alert";
import frownIcon from "../assets/frown.svg";
import alertTriangleIcon from "../assets/alert-triangle.svg";
import alertCircleIcon from "../assets/alert-circle.svg";
import checkCircleIcon from "../assets/check-circle.svg";

const alertBaseStyle = {
	display: "flex",
	alignItems: "center",
	gap: "10px",
	padding: "14px 20px",
	borderRadius: "6px",
	marginBottom: "12px",
	fontWeight: "bold",
	fontSize: "14px",
};

const errorAlertStyle = { ...alertBaseStyle, backgroundColor: "#F9C8C8", color: "#C0392B" };
const warningAlertStyle = { ...alertBaseStyle, backgroundColor: "#F9D9C8", color: "#D35400" };
const infoAlertStyle = { ...alertBaseStyle, backgroundColor: "#F9EBC8", color: "#B7950B" };
const successAlertStyle = { ...alertBaseStyle, backgroundColor: "#CEF7CD", color: "#1E8449" };

function AlertPage() {
	return (
		<div>
			<Alert message="This is error alert box" css={errorAlertStyle} iconSrc={frownIcon} />
			<Alert message="This is warning alert box" css={warningAlertStyle} iconSrc={alertTriangleIcon} />
			<Alert message="This is info alert box" css={infoAlertStyle} iconSrc={alertCircleIcon} />
			<Alert message="This is success alert box" css={successAlertStyle} iconSrc={checkCircleIcon} />
		</div>
	);
}

export default AlertPage;
