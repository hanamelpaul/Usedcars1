
// Get form
let sellForm = document.getElementById("sellForm");


// Image preview
let carImage = document.getElementById("carImage");

carImage.addEventListener("change", function() {

    let imageFile = carImage.files[0];

    if (imageFile) {

        if (!imageFile.type.startsWith("image/")) {

            alert("Please select a valid image");

            carImage.value = "";

            return;

        }

        let reader = new FileReader();

        reader.onload = function() {

            document.getElementById("imagePreview").src = reader.result;

            document.getElementById("imagePreview").classList.remove("d-none");

        };

        reader.readAsDataURL(imageFile);

    }

});


// Form submit
sellForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get image
    let imageFile = carImage.files[0];

    if (!imageFile) {

        alert("Please upload a car image");

        return;

    }

    if (!imageFile.type.startsWith("image/")) {

        alert("Please select a valid image");

        return;

    }

    // Check image size (2 MB)
    if (imageFile.size > 2 * 1024 * 1024) {

        alert("Image size should be less than 2 MB");

        return;

    }


    // Read image
    let reader = new FileReader();

    reader.onload = function() {


        // Get seller details
        let sellerName = document.getElementById("sellerName").value;

        let sellerEmail = document.getElementById("sellerEmail").value;

        let sellerPhone = document.getElementById("sellerPhone").value;


        // Get car details
        let carName = document.getElementById("carName").value;

        let carYear = document.getElementById("carYear").value;

        let carFuel = document.getElementById("carFuel").value;

        let carTransmission = document.getElementById("carTransmission").value;

        let carKm = document.getElementById("carKm").value;

        let carPrice = document.getElementById("carPrice").value;

        let carDescription = document.getElementById("carDescription").value;


        // Create car object
        let carDetails = {

            sellerName: sellerName,

            sellerEmail: sellerEmail,

            sellerPhone: sellerPhone,

            carName: carName,

            carYear: carYear,

            carFuel: carFuel,

            carTransmission: carTransmission,

            carKm: carKm,

            carPrice: carPrice,

            carImage: reader.result,

            carDescription: carDescription

        };


        // Get existing cars
        let cars = JSON.parse(sessionStorage.getItem("sellCars")) || [];


        // Add new car
        cars.push(carDetails);


        // Store in sessionStorage
        sessionStorage.setItem("sellCars", JSON.stringify(cars));


        // Show success message
        document.getElementById("successMessage").classList.remove("d-none");


        // Reset form
        sellForm.reset();

        // Hide image preview
        document.getElementById("imagePreview").classList.add("d-none");

    };


    // Convert image to Base64
    reader.readAsDataURL(imageFile);

});


