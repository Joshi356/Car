const carData = [
  { image: "images/car1.jpg", name: "Honda Civic", price: "₹ 2,50,000" },
  { image: "images/car2.jpg", name: "2019 Ford EcoSport", price: "₹ 7,20,000" },
  { image: "images/car3.jpg", name: "2018 Maruti Suzuki", price: "₹ 3,50,000" },
  { image: "images/car4.jpg", name: "2018 Maruti Suzuki", price: "₹ 3,50,000" },
  { image: "images/car3.jpg", name: "2018 Maruti Suzuki", price: "₹ 3,50,000" },
  { image: "images/car4.jpg", name: "2018 Maruti Suzuki", price: "₹ 3,50,000" }
];

const carTrack = document.getElementById("carTrack");

function renderCar(car) {
  const carDiv = document.createElement("div");
  carDiv.classList.add("car");
  carDiv.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <p>${car.name}</p>
      <p>${car.price}</p>
    `;
  carTrack.appendChild(carDiv);
}

carData.forEach(renderCar);

const form = document.getElementById("sellCarForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const details = document.getElementById("carDetails").value.trim();
  const price = document.getElementById("carPrice").value.trim();
  const imageURL = document.getElementById("carImageURL").value.trim();

  if (!details || !price || !imageURL) return;

  const newCar = {
    image: imageURL,
    name: details,
    price: "₹ " + price,
  };

  carData.push(newCar);
  renderCar(newCar);
  form.reset();

  const sound = document.getElementById("carPass");
  if (sound) {
    sound.currentTime = 1;
    sound.play();
  }
});

function scrollCarousel(direction) {
  const container = document.getElementById("carTrack");
  const scrollAmount = 300;
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth",
  });
}
const carImage = document.getElementById("car-image");
const hoverSound = document.getElementById("carSound");

carImage.addEventListener("mouseenter", () => {
  hoverSound.currentTime = 1; // Rewind to start
  hoverSound.play();
});
