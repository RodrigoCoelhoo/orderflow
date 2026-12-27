import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../lib/stripe";
import CheckoutForm from "../components/CheckoutForm";

const clientSecret ="pi_3TxbK21soJBC3xCM08CYUVRx_secret_Oc1PF2aOLowf4R170vPdOls8R";

export default function PaymentPage() {
    return (
        <Elements
            stripe={stripePromise}
            options={{ clientSecret }}
        >
            <CheckoutForm />
        </Elements>
    );
}