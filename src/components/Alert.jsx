import frownIcon from "../assets/frown.svg";
import alertTriangleIcon from "../assets/alert-triangle.svg";
import alertCircleIcon from "../assets/alert-circle.svg";
import checkCircleIcon from "../assets/check-circle.svg";

function Alert({ message, css, iconSrc }) {
	return (
		<div style={css}>
			<img src={iconSrc} alt="" />
			<strong>{message}</strong>
		</div>
	);
}

export default Alert;
