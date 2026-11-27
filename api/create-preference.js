import { MercadoPagoConfig, Preference } from 'mercadopago'
import productList from '../src/data/productsData.js'

const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN })

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' })

    const cart = req.body?.items
    if (!Array.isArray(cart) || cart.length === 0) {
        return res.status(400).json({ error: 'Carrito vacío' })
    }   

    // Los precios salen de TU lista de productos, nunca del navegador:
    // si no, alguien podría pagar $1 por una lasagna.
    const items = []
    for (const { id, quantity } of cart) {
        const product = productList.find((p) => p.id === id)
        if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
            return res.status(400).json({ error: 'Producto inválido' })
        }
        items.push({
            id: product.id,
            title: product.name,
            quantity,
            unit_price: product.price,
            currency_id: 'ARS',
        })
    }

    const siteUrl = process.env.SITE_URL

    try {
        const result = await new Preference(client).create({
            body: {
                items,
                back_urls: {
                    success: `${siteUrl}/pago/exitoso`,
                    failure: `${siteUrl}/pago/fallido`,
                    pending: `${siteUrl}/pago/pendiente`,
                },
                auto_return: 'approved',
                external_reference: `pedido-${Date.now()}`,
            },
        })
        return res.status(200).json({ url: result.init_point })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ error: 'No se pudo crear el pago' })
    }
}