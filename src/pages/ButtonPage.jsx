import Button from "../components/Button";

const btnBase = {
	color: "white",
	padding: "10px 40px",
	border: "none",
	borderRadius: "4px",
	fontSize: "14px",
	cursor: "pointer",
};

const primaryStyle = { ...btnBase, backgroundColor: "#074EE8" };
const secondaryStyle = { ...btnBase, backgroundColor: "#07A4E8" };
const errorBtnStyle = { ...btnBase, backgroundColor: "#DE5753" };
const successBtnStyle = { ...btnBase, backgroundColor: "#26B795" };

const rowStyle = {
	display: "flex",
	alignItems: "center",
	gap: "24px",
	marginBottom: "16px",
};

const labelStyle = {
	width: "80px",
	fontSize: "14px",
	color: "#333",
};

function ButtonPage() {
	return (
		<div>
			<div style={rowStyle}>
				<span style={labelStyle}>Primary</span>
				<Button label="Large" css={primaryStyle} />
			</div>
			<div style={rowStyle}>
				<span style={labelStyle}>Secondary</span>
				<Button label="Large" css={secondaryStyle} />
			</div>
			<div style={rowStyle}>
				<span style={labelStyle}>Error</span>
				<Button label="Large" css={errorBtnStyle} />
			</div>
			<div style={rowStyle}>
				<span style={labelStyle}>Success</span>
				<Button label="Large" css={successBtnStyle} />
			</div>
		</div>
	);
}

export default ButtonPage;
