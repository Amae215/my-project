function BillingDetails({ data }) {
return (
<div style={{ marginTop: "20px" }}>
<h3>Billing Details</h3>
<p>Product Name: {data.productName}</p>
<p>Quantity: {data.quantity}</p>
<p>Unit Price: ₱{data.unitPrice}</p>
<p><strong>Total: ₱{data.total}</strong></p>
</div>
);
}

export default BillingDetails;