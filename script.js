fetch("http://localhost:5000/api/products")
.then(res => res.json())
.then(data => {
    const container = document.getElementById("products");

    container.innerHTML = ""; // clear old content

    data.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Rs. ${p.price}</p>
                <p>${p.description}</p>
                <button onclick="addToCart('${p.id}')">Add to Cart</button>
            </div>
        `;
    });
})
.catch(err => console.log("Error:", err));