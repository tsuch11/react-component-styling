// Start coding here

const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: '#444444',
    width: '650px',
    minHeight: '56px',
    borderRadius: '10px',
    padding: '14px 18px',
    margin: '8px 0',
    boxSizing: 'border-box',
    fontWeight: '700',
    letterSpacing: '0.01em'
};

const alertColors = {
    success: '#CEF7CD',
    error: '#F9C8C8',
    warning: '#F9D9C8',
    info: '#F9EBC8'
};

function Alert({ type, message, logo }) {
    const backgroundColor = alertColors[type];

    return (
        <div style={{ ...baseStyle, backgroundColor }}>
            {logo}
            <span>{message}</span>
        </div>
    );
}

export default Alert;