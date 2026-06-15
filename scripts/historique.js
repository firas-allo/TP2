document.addEventListener("DOMContentLoaded", async () => {
  const ordersContainer = document.getElementById("history-container");
  let allOrders;

  const response = await fetch("http://127.0.0.1:8080/commandes", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  allOrders = await response.json();

  console.log(allOrders);

  if (allOrders.length > 0) {
    const cardContainer = document.createElement("div");
    cardContainer.className =
      "d-flex flex-row align-items-center justify-content-center flex-wrap m-3 p-2 gap-3";

    cardContainer.innerHTML = "";

    allOrders.forEach((element) => {
      const cardDiv = document.createElement("div");
      cardDiv.className = "card shadow-sm";

      const cardHeader = document.createElement("h5");
      cardHeader.className = "card-header";
      cardHeader.textContent = element.id;

      // Card body
      const cardBody = document.createElement("div");
      cardBody.className = "card-body";

      // List for details
      const ul = document.createElement("ul");

      const baseLi = document.createElement("li");
      baseLi.className = "card-text";
      baseLi.innerHTML = `<strong>Base:</strong> ${element.base}`;

      const glacageLi = document.createElement("li");
      glacageLi.className = "card-text";
      glacageLi.innerHTML = `<strong>Glacage: </strong> ${element.glacage}`;

      const cremeLi = document.createElement("li");
      cremeLi.className = "card-text";
      cremeLi.innerHTML = `<strong>Creme: </strong> ${element.creme}`;

      const ceriseLi = document.createElement("li");
      ceriseLi.className = "card-text";
      ceriseLi.innerHTML = `<strong>Cerise: </strong> ${element.cerise}`;

      const nomLi = document.createElement("li");
      nomLi.className = "card-text";
      nomLi.innerHTML = `<strong>Nom: </strong> ${element.nom}`;

      const adresseLi = document.createElement("li");
      adresseLi.className = "card-text";
      adresseLi.innerHTML = `<strong>Adresse: </strong> ${element.adresse}`;

      const prixLi = document.createElement("li");
      prixLi.className = "card-text";
      prixLi.innerHTML = `<strong>Prix: </strong> ${element.prix}`;

      ul.appendChild(baseLi);
      ul.appendChild(glacageLi);
      ul.appendChild(cremeLi);
      ul.appendChild(ceriseLi);
      ul.appendChild(nomLi);
      ul.appendChild(adresseLi);
      ul.appendChild(prixLi);

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.id = "delete-btn";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "Delete";

      deleteBtn.addEventListener("click", async () => {
        const response = await fetch(
          `http://127.0.0.1:8080/commande/${element.id}`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
          }
        );

        alert("Commande supprimée");
      });

      cardBody.appendChild(ul);
      cardBody.appendChild(deleteBtn);

      cardDiv.appendChild(cardHeader);
      cardDiv.appendChild(cardBody);

      cardContainer.appendChild(cardDiv);
    });

    ordersContainer.append(cardContainer);
    return;
  }
  ordersContainer.innerHTML = "<p>Pas </p>";
});
