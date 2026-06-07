import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY!)

interface OrderItem {
  product_name: string
  price: number
  quantity: number
}

interface PurchaseConfirmationParams {
  to: string
  orderId: string
  items: OrderItem[]
  total: number
}

export async function sendPurchaseConfirmation({
  to,
  orderId,
  items,
  total,
}: PurchaseConfirmationParams): Promise<void> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL!
  const fromEmail = process.env.RESEND_FROM_EMAIL!
  const fromName = process.env.RESEND_FROM_NAME!

  const itemRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">
          ${item.product_name}${item.quantity > 1 ? ` x${item.quantity}` : ''}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;text-align:right;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>`
    )
    .join('')

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmation</title>
</head>
<body style="margin:0;padding:0;background-color:#f9f9f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <!-- Header -->
          <tr>
            <td style="background:#000000;padding:32px 40px;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:900;letter-spacing:-0.5px;">SOLO RISK</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.6);font-size:13px;text-transform:uppercase;letter-spacing:2px;">Order Confirmation</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#000;">Payment Successful</h2>
              <p style="margin:0 0 32px;color:#666;font-size:15px;line-height:1.6;">
                Thank you for your purchase. Your digital assets are ready to download from your profile dashboard.
              </p>

              <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1.5px;">Order ID</p>
              <p style="margin:0 0 24px;font-size:13px;font-weight:600;color:#333;font-family:monospace;">${orderId}</p>

              <!-- Items table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0f0f0;border-radius:8px;overflow:hidden;margin-bottom:24px;">
                <thead>
                  <tr style="background:#f9f9f9;">
                    <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Product</th>
                    <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRows}
                </tbody>
                <tfoot>
                  <tr style="background:#f9f9f9;">
                    <td style="padding:12px;font-weight:800;font-size:14px;">Total</td>
                    <td style="padding:12px;font-weight:900;font-size:16px;text-align:right;">$${total.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>

              <a href="${appUrl}/profile"
                 style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">
                Go to Downloads
              </a>

              <p style="margin:32px 0 0;font-size:13px;color:#999;line-height:1.6;">
                If you have any issues, reply to this email or contact us at
                <a href="mailto:solorisk.business@gmail.com" style="color:#000;">solorisk.business@gmail.com</a>
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f9f9f9;padding:24px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#bbb;">
                © ${new Date().getFullYear()} Solo Risk. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  await resend.emails.send({
    from: `${fromName} <${fromEmail}>`,
    to,
    subject: `Order Confirmed — Solo Risk #${orderId.slice(0, 8).toUpperCase()}`,
    html,
  })
}
