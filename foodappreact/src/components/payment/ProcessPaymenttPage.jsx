import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useError } from '../common/ErrorDisplay';
import Payment from "./Payment";

const ProcessPaymenttPage = () => {

    const [searchParams] = useSearchParams();
    const [paymentCompleted, setPaymentCompleted] = useState(false);

    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    const [orderDetails, setOrderDetails] = useState({
        orderId: '',
        amount: 0
    });

    useEffect(() => {
        const orderId = searchParams.get('orderid');
        const amount = searchParams.get('amount');

        if (!orderId || !amount) {
            showError('Missing order information in URL');
            return;
        }

        if (isNaN(amount)) {
            showError('Invalid amount specified');
            return;
        }

        setOrderDetails({
            orderId: orderId,
            amount: amount
        });

    }, [searchParams]);

    const handlePaymentSuccess = (paymentIntent) => {
        console.log('Payment succeeded:', paymentIntent);
        setPaymentCompleted(true);

        setTimeout(() => {
            navigate('/my-order-history');
        }, 8000);
    };

    if (paymentCompleted) {
        return (
            <div
                style={{
                    minHeight: '80vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px'
                }}
            >
                <div
                    style={{
                        maxWidth: '480px',
                        width: '100%',
                        padding: '32px',
                        borderRadius: '24px',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, #d4fc79, #96e6a1)',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.15)'
                    }}
                >
                    <h2 style={{ fontWeight: 700, marginBottom: '12px' }}>
                        🎉 Payment Successful!
                    </h2>
                    <p style={{ marginBottom: '8px', fontWeight: 500 }}>
                        Thank you for your purchase
                    </p>
                    <p style={{ fontSize: '14px', marginBottom: '12px' }}>
                        Order ID: <strong>{orderDetails.orderId}</strong>
                    </p>
                    <p style={{ fontSize: '14px' }}>
                        You will receive an email confirming your payment.
                    </p>
                    <p style={{ fontSize: '13px', marginTop: '16px', opacity: 0.8 }}>
                        Redirecting to your order history…
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            style={{
                minHeight: '80vh',
                padding: '20px',
                background: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)'
            }}
        >
            <ErrorDisplay />

            <Payment
                amount={orderDetails.amount}
                orderId={orderDetails.orderId}
                onSuccess={handlePaymentSuccess}
            />
        </div>
    );
};

export default ProcessPaymenttPage;
