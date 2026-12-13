
// Get all car cards
let cars = document.querySelectorAll(".car-item");

// Get filter elements
let searchInput = document.getElementById("searchInput");
let fuelFilter = document.getElementById("fuelFilter");
let transmissionFilter = document.getElementById("transmissionFilter");
let priceFilter = document.getElementById("priceFilter");

let clearBtn = document.getElementById("clearBtn");


// Filter function
function filterCars() {

    // Get input values
    let searchValue = searchInput.value.toLowerCase();

    let fuelValue = fuelFilter.value;

    let transmissionValue = transmissionFilter.value;

    let priceValue = priceFilter.value;

    let count = 0;


    // Loop through all cars
    cars.forEach(function(car) {

        // Get car details from HTML
        let name = car.querySelector(".card").getAttribute("data-name");

        let fuel = car.querySelector(".card").getAttribute("data-fuel");

        let transmission = car.querySelector(".card").getAttribute("data-transmission");

        let price = Number(car.querySelector(".card").getAttribute("data-price"));


        // Check conditions
        let searchMatch = name.toLowerCase().includes(searchValue);

        let fuelMatch = fuelValue === "" || fuel === fuelValue;

        let transmissionMatch = transmissionValue === "" || transmission === transmissionValue;

        let priceMatch = priceValue === "" || price <= Number(priceValue);


        // Display matching cars
        if(searchMatch && fuelMatch && transmissionMatch && priceMatch) {

            car.style.display = "";

            count++;

        } else {

            car.style.display = "none";

        }

    });


    // Update car count
    document.getElementById("carCount").innerText =
        count + " Cars Found";


    // Show no results message
    document.getElementById("noResults").classList.toggle(
        "d-none", count !== 0
    );

}


// Search event
searchInput.addEventListener("input", filterCars);


// Filter events
fuelFilter.addEventListener("change", filterCars);

transmissionFilter.addEventListener("change", filterCars);

priceFilter.addEventListener("change", filterCars);


// Clear filters
clearBtn.addEventListener("click", function() {

    searchInput.value = "";

    fuelFilter.value = "";

    transmissionFilter.value = "";

    priceFilter.value = "";

    filterCars();

});


// View car details
function showDetails(button) {

    let card = button.closest(".card");

    let name = card.getAttribute("data-name");

    let fuel = card.getAttribute("data-fuel");

    let transmission = card.getAttribute("data-transmission");

    let price = Number(card.getAttribute("data-price"));

    let image = card.querySelector("img").src;

    let details = card.querySelector(".text-muted").innerText;


    document.getElementById("modalContent").innerHTML = `

        <img src="${image}" class="img-fluid rounded mb-3">

        <h4>${name}</h4>

        <h5 class="text-warning">₹${price.toLocaleString("en-IN")}</h5>

        <p>${details}</p>

        <p>Fuel: ${fuel}</p>

        <p>Transmission: ${transmission}</p>

        <p>Contact AutoMart for more information.</p>

    `;


    // Open Bootstrap modal
    let modal = new bootstrap.Modal(
        document.getElementById("carModal")
    );

    modal.show();

}


// Initial car count
filterCars();
