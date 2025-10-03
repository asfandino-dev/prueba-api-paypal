import { Router } from "express";
import {
    createdOrder,
    capturedOrder,
    cancelOrder
} from '../controllers/payment.controller.js'


const router = Router()

router.post('/create-order', createdOrder)
router.get('/capture-order', capturedOrder)
router.get('/cancel-order', cancelOrder)


export default router;