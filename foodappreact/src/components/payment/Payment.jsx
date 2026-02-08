import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

// Load Stripe with your publishable key
const stripeInstance = loadStripe(
  'pk_test_51SomLMBciAur6f6nBYPHDZ1xDk61IxBAzrazoZksZ5JeYi0qnjn3TEEtEHRVLs5YdBw43odxFtDhN1gVNdGFRPN700WCTLaQXP'
);

const PaymentForm = ({ amount, orderId, onSuccess }) => {

    const stripe = useStripe();
    const elements = useElements();

    const [loading, setLoading] = useState(false);
    const { ErrorDisplay, showError } = useError();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) return;

        setLoading(true);

        try {
            const body = { amount, orderId };
            const paymentInitilizeResponse = await ApiService.proceedForPayment(body);

            if (paymentInitilizeResponse.statusCode !== 200) {
                throw new Error(paymentInitilizeResponse.message || 'Failed to initialize payment');
            }

            const uniqueTransactionId = paymentInitilizeResponse.data;

            const { error: stripeError, paymentIntent } =
                await stripe.confirmCardPayment(uniqueTransactionId, {
                    payment_method: {
                        card: elements.getElement(CardElement),
                        billing_details: {}
                    }
                });

            if (stripeError) throw stripeError;

            if (paymentIntent.status === 'succeeded') {
                await ApiService.updateOrderPayment({
                    orderId,
                    amount,
                    transactionId: paymentIntent.id,
                    success: true
                });
                onSuccess(paymentIntent);
            } else {
                await ApiService.updateOrderPayment({
                    orderId,
                    amount,
                    transactionId: paymentIntent.id,
                    success: false
                });
            }

        } catch (error) {
            showError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <ErrorDisplay />

            {/* CARD INPUT */}
            <div
                style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                    marginBottom: '20px'
                }}
            >
                <CardElement
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#32325d',
                                '::placeholder': { color: '#aab7c4' }
                            }
                        }
                    }}
                />
            </div>

            {/* PAY BUTTON */}
            <button
                type="submit"
                disabled={!stripe || loading}
                style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '16px',
                    fontWeight: 600,
                    borderRadius: '25px',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#ffffff',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    opacity: loading ? 0.7 : 1
                }}
            >
                {loading ? 'Processing...' : `Pay $${amount}`}
            </button>
        </form>
    );
};

const Payment = ({ amount, orderId, onSuccess }) => {

    return (
        <div
            style={{
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '420px',
                    padding: '24px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.12)'
                }}
            >
                <h2
                    style={{
                        textAlign: 'center',
                        marginBottom: '20px',
                        fontWeight: 700
                    }}
                >
                    Complete Payment
                </h2>

                <Elements stripe={stripeInstance}>
                    <PaymentForm
                        amount={amount}
                        orderId={orderId}
                        onSuccess={onSuccess}
                    />
                </Elements>
            </div>
        </div>
    );
};

export default Payment;
