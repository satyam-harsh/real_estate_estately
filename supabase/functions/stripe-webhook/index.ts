import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.0.0"
import Stripe from "https://esm.sh/stripe@14.14.0?target=deno"

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
    // This is needed to use the Fetch API rather than Node's http client
    httpClient: Stripe.createFetchHttpClient(),
    apiVersion: '2023-10-16', // Deno version might differ, stick to stable
})
const cryptoProvider = Stripe.createSubtleCryptoProvider()

console.log('Stripe Webhook Handler Started')

serve(async (req) => {
    const signature = req.headers.get('Stripe-Signature')

    if (!signature) {
        return new Response('No signature', { status: 400 })
    }

    const body = await req.text()

    let event;
    try {
        event = await stripe.webhooks.constructEventAsync(
            body,
            signature,
            Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? '',
            undefined,
            cryptoProvider
        )
    } catch (err) {
        console.error(`Webhook signature verification failed.`, err.message)
        return new Response(err.message, { status: 400 })
    }

    const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object
        const bookingId = session.metadata?.bookingId

        if (bookingId) {
            console.log(`Updating booking ${bookingId} to confirmed`)
            const { error } = await supabase
                .from('bookings')
                .update({
                    status: 'confirmed',
                    payment_intent_id: session.payment_intent as string
                })
                .eq('id', bookingId)

            if (error) {
                console.error('Error updating booking:', error)
                return new Response('Database error', { status: 500 })
            }
        }
    }

    return new Response(JSON.stringify({ received: true }), {
        headers: { 'Content-Type': 'application/json' },
    })
})
