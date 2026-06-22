const PRICES = {
  vanille: 10,
  chocolat: 11,
  glacage: 3,    
  creme: 2,
  cerise: 1};

function cakeimage() {
  let base = document.getElementById("saveurbase").value;
  let glace = document.getElementById("saveurglace").value;
  let cerise = document.getElementById("cerise").checked;
  let creme = document.getElementById("creme").checked;
  let totalPrice = document.getElementById("totalPrice");

  if (base === "") {
    document.getElementById("typecake").innerHTML ='<p class="placeholder-text">Commencez par choisir le type de gâteau.</p>';
    document.getElementById("cerisecreme").innerHTML = "";
    document.getElementById("nombreContainer").innerHTML = "";
    return;
  }

  //
  let urlImage = "";

  if (base === "chocolat" && glace === "") {
    urlImage = '<img src="images/base_chocolat.png" class="cake-image">';
  }
  else if (base === "vanille" && glace === "") {
    urlImage = '<img src="images/base_vanille.png" class="cake-image">';
  }
  else if (base === "vanille" && glace === "vanille") {
    urlImage = '<img src="images/base_vanille_glacage_vanille.png" class="cake-image">';
  }
  else if (base === "vanille" && glace === "chocolat") {
    urlImage = '<img src="images/base_vanille_glacage_chocolat.png" class="cake-image">';
  }
  else if (base === "vanille" && glace === "fraise") {
    urlImage ='<img src="images/base_vanille_glacage_fraise.png" class="cake-image">';
  }
  else if (base === "chocolat" && glace === "vanille") {
    urlImage ='<img src="images/base_chocolat_glacage_vanille.png" class="cake-image">';
  }
  else if (base === "chocolat" && glace === "chocolat") {
    urlImage ='<img src="images/base_chocolat_glacage_chocolat.png" class="cake-image">';
  }
  else if (base === "chocolat" && glace === "fraise") {
    urlImage ='<img src="images/base_chocolat_glacage_fraise.png" class="cake-image">';
  }

  document.getElementById("typecake").innerHTML = urlImage;

  //
  let htmlToppings = "";

  if (cerise) {
    htmlToppings +='<img src="images/cerise.png" alt="cerise" id="img-cerise" class="cherry-topping">';
  }
  if (creme) {
    htmlToppings +='<img src="images/creme_fouettee.png" id="img-creme" alt="Crema Extra" class="cream-topping">';
  }

  document.getElementById("cerisecreme").innerHTML = htmlToppings;

  const prixBase = PRICES[base] || 0;
  const prixGlacage = glace ? PRICES.glacage : 0;
  const prixCreme = creme ? PRICES.creme : 0;
  const prixCerise = cerise ? PRICES.cerise : 0;
  const total = prixBase + prixGlacage + prixCreme + prixCerise;
  
  totalPrice.textContent = `${total} $`;

}

function reset() {
  document.getElementById("typecake").innerHTML = "";
  document.getElementById("cerisecreme").innerHTML = "";
  document.getElementsByClassName("cake-image").src = "";
  //document.getElementById("container").reset();
  document.getElementById("totalPrice").textContent = "0 $";
}


const cakeForm = document.getElementById("cakeform");

cakeForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(cakeForm);
  const commande = {
    base: formData.get("base"),
    glacage: formData.get("glacage"),
    creme: formData.get("creme") ? "oui" : "non",
    cerise: formData.get("cerise") ? "oui" : "non",
    nom: formData.get("nom"),
    adresse: formData.get("adresse"),
    prix: document.getElementById("totalPrice").innerText
  };

  const response = await fetch("http://127.0.0.1:8080/commande", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(commande),
  });

  const message = await response.json();
  alert(message);
  reset();
});

cakeForm.addEventListener("reset", (e) => {
  setTimeout(() => {
    reset();
    document.getElementById("totalPrice").textContent = "0 $";
  }, 0);
});
