import { useEffect } from "react";

function HomePage() {
useEffect(() => {
document.title = "Home";
}, []);

return (
<div>
<h2>Welcome to Price Checker App</h2>

<h3>Conditional Rendering</h3>
<p>Components can be shown or hidden based on conditions.</p>

<h3>useEffect</h3>
<p>useEffect is used to run code when the component loads, like changing the document title.</p>

<h3>Routing</h3>
<p>Link lets us navigate between pages. Routes define which component shows for which path.</p>
</div>
);
}

export default HomePage;