// Start coding here
const baseButtonStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '171.19px',
    height: '50px',
    border: 'none',
    borderRadius: '4px',
    padding: '0 16px',
    margin: '8px 0',
    color: '#FFFFFF',
    fontSize: '16px',
};

const buttonColors = {
    primary: '#074EE8',
    secondary: '#07A4E8',
};

function Button({ type, message }) {
    const backgroundColor = buttonColors[type];

    return <div style={{ ...baseButtonStyle, backgroundColor }}>{message}</div>;
}

export default Button;