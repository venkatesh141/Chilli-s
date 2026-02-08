const Footer = () => {
    return (
        <footer
            style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: '#ffffff',
                marginTop: '60px'
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '24px 16px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'center'
                }}
            >
                <p style={{ margin: 0, fontWeight: 500 }}>
                    &copy; {new Date().getFullYear()} Chili's . All Rights Reserved.
                </p>

                <div
                    style={{
                        display: 'flex',
                        gap: '16px',
                        marginTop: '12px'
                    }}
                >
                    <a
                        href="/home"
                        style={{
                            color: '#ffffff',
                            textDecoration: 'none',
                            fontWeight: 500
                        }}
                    >
                        Terms of Service
                    </a>

                    <a
                        href="/home"
                        style={{
                            color: '#ffffff',
                            textDecoration: 'none',
                            fontWeight: 500
                        }}
                    >
                        Privacy Policy
                    </a>

                    <a
                        href="/home"
                        style={{
                            color: '#ffffff',
                            textDecoration: 'none',
                            fontWeight: 500
                        }}
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
