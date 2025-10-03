import { HOST, PAYPAL_API, PAYPAL_API_CLIENT, PAYPAL_API_SECRET } from "../config.js"
import axios from "axios"

export const createdOrder = async(req, res) => {
    const order = {
        intent: "CAPTURE",
        purchase_units:[
            {
                amount: {
                currency_code: "USD",
                value: "100.00",
                }
            }
        ],
        application_context:{
            brand_name: "Mi tiendita",
            landing_page: "NO_PREFERENCE",
            user_action: "PAY_NOW",
            return_url: `${HOST}/capture-order`,
            cancel_url: `${HOST}/cancel-order`,
        }
    }

    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    const {data:{access_token}} = await axios.post(`${PAYPAL_API}/v1/oauth2/token`, params, {
        auth: {
            username: PAYPAL_API_CLIENT,
            password: PAYPAL_API_SECRET
        }
    })
    const response = await axios.post(`${PAYPAL_API}/v2/checkout/orders`, order,{
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${access_token}`
        }
    })
    
    return res.json(response.data)

}
export const capturedOrder = async(req, res) => {
    const { token } = req.query

    const response = await axios.post(`${PAYPAL_API}/v2/checkout/orders/${token}/capture`, {}, {
        auth: {
            username: PAYPAL_API_CLIENT,
            password: PAYPAL_API_SECRET
        }
    })
    console.log(response.data)
    return res.send('payed')
}

export const cancelOrder = (req, res) => res.redirect('/')

