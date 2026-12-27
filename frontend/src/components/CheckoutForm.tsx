import {
    PaymentElement,
    useElements,
    useStripe,
} from "@stripe/react-stripe-js";

export default function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        if (!stripe || !elements) { return; }

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required",
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert(`Success! Status: ${paymentIntent?.status}`);
    }

    return (
        <form onSubmit={handleSubmit}>
            <PaymentElement />

            <button disabled={!stripe}>
                Pay
            </button>
        </form>
    );
}