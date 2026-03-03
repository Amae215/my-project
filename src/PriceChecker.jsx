
import { useState, useEffect } from "react";
import ProductDetails from "./ProductDetails";
import BillingDetails from "./BillingDetails";

function PriceChecker() {
const [billingData, setBillingData] = useState(null);

useEffect(() => { document.title = "Price Checker"; }, []);

return (
<div style={{
maxWidth:"450px",
margin:"20px auto",
padding:"20px",
backgroundColor:"#14035f", // light off-white
border:"1px solid #2a025fa9",
borderRadius:"10px",
boxShadow:"0 4px 8px rgba(28, 4, 71, 0.68)"
}}>
<h2 style={{ textAlign:"center", color:"#d1e7ff" }}>Price Checker</h2>
<ProductDetails setBillingData={setBillingData} />
{billingData && <BillingDetails data={billingData} />}
</div>
);
}

export default PriceChecker;