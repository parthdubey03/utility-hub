import { BookingRequest } from "@/types";

export interface InvoiceItem {
  description: string;
  price: number;
}

export interface BookingInvoice {
  items: InvoiceItem[];
  total: number;
  tax: number;
  discount: number;
  grandTotal: number;
  generatedAt: string;
  productName?: string;
  serialNumber?: string;
  modelName?: string;
}

const INVOICE_SEPARATOR = "\n---INVOICE_DATA---\n";

/**
 * Parses the problem description to extract the original description and the invoice details.
 */
export function parseBookingDescription(problemDescription: string): {
  originalDescription: string;
  invoice: BookingInvoice | null;
} {
  if (!problemDescription) {
    return { originalDescription: "", invoice: null };
  }

  const parts = problemDescription.split(INVOICE_SEPARATOR);
  const originalDescription = parts[0] || "";
  let invoice: BookingInvoice | null = null;

  if (parts.length > 1 && parts[1]) {
    try {
      invoice = JSON.parse(parts[1]);
    } catch (e) {
      console.error("Failed to parse invoice JSON", e);
    }
  }

  return { originalDescription, invoice };
}

/**
 * Serializes the original description and invoice details into a single text block.
 */
export function serializeBookingDescription(
  originalDescription: string,
  invoice: BookingInvoice | null
): string {
  if (!invoice) {
    return originalDescription;
  }
  return `${originalDescription}${INVOICE_SEPARATOR}${JSON.stringify(invoice)}`;
}

/**
 * Triggers browser print-to-pdf for the given booking and invoice.
 */
export function printInvoice(
  booking: BookingRequest,
  invoice: BookingInvoice,
  workerName?: string
) {
  if (typeof window === "undefined") return;

  const iframe = document.createElement("iframe");
  iframe.style.position = "absolute";
  iframe.style.width = "0px";
  iframe.style.height = "0px";
  iframe.style.border = "none";
  iframe.style.left = "-9999px";
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document || iframe.contentDocument;
  if (!doc) return;

  const invoiceId = `INV-${booking.id.substring(0, 8).toUpperCase()}`;
  const dateStr = new Date(invoice.generatedAt || Date.now()).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const serviceName = booking.serviceCategory
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const itemsHtml = invoice.items
    .map(
      (item, idx) => `
    <tr style="border-bottom: 1px solid #f1f5f9;">
      <td style="padding: 14px 12px; text-align: left; color: #64748b; font-size: 13px;">${idx + 1}</td>
      <td style="padding: 14px 12px; text-align: left; font-weight: 500; color: #1e293b; font-size: 13px;">${item.description}</td>
      <td style="padding: 14px 12px; text-align: right; font-weight: 600; color: #1e293b; font-size: 13px;">₹${item.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
    </tr>
  `
    )
    .join("");

  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice - ${invoiceId}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          
          body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #1e293b;
            padding: 40px;
            background: #fff;
            margin: 0;
            line-height: 1.5;
          }
          
          .invoice-card {
            max-width: 800px;
            margin: 0 auto;
          }
          
          .header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 1px dashed #cbd5e1;
            padding-bottom: 24px;
            margin-bottom: 32px;
          }
          
          .company-details h1 {
            font-size: 26px;
            font-weight: 800;
            color: #2563eb;
            margin: 0 0 6px 0;
            letter-spacing: -0.02em;
          }
          
          .company-details p {
            font-size: 12px;
            color: #64748b;
            margin: 0;
            font-weight: 500;
          }
          
          .invoice-meta {
            text-align: right;
          }
          
          .invoice-meta h2 {
            font-size: 28px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 8px 0;
            letter-spacing: -0.03em;
          }
          
          .invoice-meta p {
            font-size: 13px;
            color: #64748b;
            margin: 0;
            line-height: 1.6;
          }
          
          .details-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 36px;
          }
          
          .detail-section {
            background: #f8fafc;
            border: 1px solid #f1f5f9;
            border-radius: 16px;
            padding: 20px;
          }
          
          .section-title {
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #94a3b8;
            margin-bottom: 12px;
            display: block;
          }
          
          .detail-section strong {
            font-size: 15px;
            color: #0f172a;
            display: block;
            margin-bottom: 6px;
          }
          
          .detail-section p {
            font-size: 13px;
            color: #475569;
            margin: 0;
            line-height: 1.5;
          }
          
          .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 32px;
          }
          
          .table th {
            background: #f8fafc;
            color: #475569;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 12px;
            text-align: left;
            border-bottom: 2px solid #e2e8f0;
          }
          
          .table th.text-right {
            text-align: right;
          }
          
          .totals-wrapper {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 40px;
          }
          
          .totals-table {
            width: 320px;
            border-collapse: collapse;
          }
          
          .totals-table td {
            padding: 8px 12px;
            font-size: 14px;
            color: #64748b;
          }
          
          .totals-table tr.grand-total {
            border-top: 1.5px solid #e2e8f0;
            font-weight: 700;
          }
          
          .totals-table tr.grand-total td {
            font-size: 18px;
            color: #2563eb;
            padding-top: 16px;
          }
          
          .footer {
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            border-top: 1px solid #e2e8f0;
            padding-top: 24px;
            margin-top: 60px;
          }
          
          .footer p {
            margin: 0 0 6px 0;
          }
          
          .badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 9999px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            background: #dcfce7;
            color: #15803d;
            margin-top: 6px;
          }
          
          @media print {
            @page {
              margin: 0;
            }
            body {
              padding: 20mm 15mm;
            }
            .invoice-card {
              max-width: 100%;
            }
          }
        </style>
      </head>
      <body>
        <div class="invoice-card">
          <div class="header">
            <div class="company-details">
              <h1>Utility Hub</h1>
              <p>Trusted Handyman & On-Demand Home Services</p>
              <p style="margin-top: 4px;">Alwar, Rajasthan, India</p>
            </div>
            <div class="invoice-meta">
              <h2>INVOICE</h2>
              <p>
                <strong>Invoice No:</strong> ${invoiceId}<br/>
                <strong>Date:</strong> ${dateStr.split(",")[0]}<br/>
                <span class="badge">Paid</span>
              </p>
            </div>
          </div>

          <div class="details-grid">
            <div class="detail-section">
              <span class="section-title">Customer Details</span>
              <strong>${booking.fullName}</strong>
              <p>
                ${booking.address}<br/>
                ${booking.city}<br/>
                <strong>Phone:</strong> +91 ${booking.phoneNumber}
                ${invoice.productName ? `<br/><strong>Product:</strong> ${invoice.productName}` : ""}
                ${invoice.modelName ? `<br/><strong>Model:</strong> ${invoice.modelName}` : ""}
                ${invoice.serialNumber ? `<br/><strong>Serial No:</strong> ${invoice.serialNumber}` : ""}
              </p>
            </div>
            <div class="detail-section">
              <span class="section-title">Service Details</span>
              <strong>${serviceName}</strong>
              <p>
                <strong>Booking ID:</strong> ${booking.id}<br/>
                <strong>Service Date:</strong> ${booking.preferredDate}<br/>
                <strong>Assigned Worker:</strong> ${workerName || "Unassigned"}
              </p>
            </div>
          </div>

          <table class="table">
            <thead>
              <tr>
                <th style="width: 60px;">S.No</th>
                <th>Description</th>
                <th style="width: 150px;" class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="totals-wrapper">
            <table class="totals-table">
              <tr>
                <td>Subtotal</td>
                <td style="text-align: right; font-weight: 600; color: #1e293b;">₹${invoice.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
              </tr>
              <tr>
                <td>GST (18%)</td>
                <td style="text-align: right; font-weight: 600; color: #1e293b;">₹${invoice.tax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
              </tr>
              <tr class="grand-total">
                <td>Grand Total</td>
                <td style="text-align: right;">₹${invoice.grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
              </tr>
            </table>
          </div>

          <div class="footer">
            <p style="font-weight: 600; color: #475569; font-size: 13px;">Thank you for choosing Utility Hub!</p>
            <p>This is a computer-generated invoice and does not require a physical signature.</p>
            <p style="color: #cbd5e1; margin-top: 12px;">utilityservicehub@gmail.com | +91 63679 89006</p>
          </div>
        </div>
      </body>
    </html>
  `);
  doc.close();

  iframe.contentWindow?.focus();
  setTimeout(() => {
    iframe.contentWindow?.print();
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 2000);
  }, 500);
}
