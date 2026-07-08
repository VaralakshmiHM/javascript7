let allProducts = [];

let productContainer = document.getElementById("products");
let search = document.getElementById("search");
let category = document.getElementById("category");
let price = document.getElementById("price");
let count = document.getElementById("count");

// Fetch Products

fetch("https://fakestoreapi.com/products")

.then(function(response){
    return response.json();
})

.then(function(data){

    allProducts = data;

    displayProducts(allProducts);

    let categories = [];

    data.forEach(function(product){

        if(!categories.includes(product.category)){
            categories.push(product.category);

            category.innerHTML +=
            `<option value="${product.category}">
                ${product.category}
            </option>`;
        }

    });

})

.catch(function(){

    productContainer.innerHTML =
    `<div class="message">
        Unable to Load Products
    </div>`;

});
// Display Products

function displayProducts(products){

    productContainer.innerHTML="";

    count.innerHTML = products.length;

    if(products.length==0){

        productContainer.innerHTML=
        `<div class="message">
            No Products Found
        </div>`;

    }
    else{

        products.forEach(function(product){

            productContainer.innerHTML +=

            `
            <div class="card">

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>${product.category}</p>

                <p class="price">$${product.price}</p>

                <button>Buy Now</button>

            </div>
            `;

        });

    }

}
// Filter Function

function filterProducts(){

    let keyword = search.value.toLowerCase();

    let selectedCategory = category.value;

    let selectedPrice = price.value;

    let filtered = [];

    allProducts.forEach(function(product){

        let searchMatch;

        if(product.title.toLowerCase().includes(keyword)){
            searchMatch = true;
        }else{
            searchMatch = false;
        }


        let categoryMatch;

        if(selectedCategory=="all"){
            categoryMatch=true;
        }else if(product.category==selectedCategory){
            categoryMatch=true;
        }else{
            categoryMatch=false;
        }


        let priceMatch;

        if(selectedPrice=="all"){
            priceMatch=true;
        }else if(product.price < Number(selectedPrice)){
            priceMatch=true;
        }else{
            priceMatch=false;
        }


        if(searchMatch && categoryMatch && priceMatch){
            filtered.push(product);
        }

    });

    displayProducts(filtered);

}

search.addEventListener("keyup",filterProducts);

category.addEventListener("change",filterProducts);

price.addEventListener("change",filterProducts);