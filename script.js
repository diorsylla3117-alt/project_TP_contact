const Prenom = document.getElementById("Prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-ajout");
const tbody = document.getElementById("liste_contact");
const indice_modifier = document.getElementById("indice");
let tab_contact = [];
btn.onclick = function () {
  if (
    Prenom.value.trim() == "" ||
    nom.value.trim() == "" ||
    tel.value.trim() == ""
  ) {
    alert("tous le champs son obligatoire");
  } else {
    let c = {
      Prenom: Prenom.value.trim(),
      nom: nom.value.trim(),
      tel: tel.value.trim(),
    };
    if (indice_modifier.value == "") {
      tab_contact.push(c);
    } else {
      tab_contact[indice_modifier.value] = c;
      btn.innerText = "Ajouter";
      indice_modifier.value = "";
      btn.classList.remove("btn-warning");
      btn.classList.add("btn-success");
    }
  }

  remplir_table();
  Prenom.value = "";
  nom.value = "";
  tel.value = "";
};
function remplir_table() {
  tbody.innerHTML = "";
  tab_contact.forEach((contact, indice) => {
    tbody.innerHTML += ` <tr>
                            <td>${indice + 1}</td>
                            <td>${contact.Prenom}</td>
                            <td>${contact.nom}</td>
                            <td>${contact.tel}</td>
                            <td>
                                <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">🖍️</button>
                                <button class="btn btn-sm btn-outline-danger" onclick="Supprimer_contact('${indice}')">❌</button>
                            </td>
                        </tr>`;
  });
}
function Supprimer_contact(position) {
  if (confirm("voulez-vou supprimer ce contact ?")) {
    tab_contact.splice(position, 1);
    remplir_table();
  }
}
function modifier_contact(position) {
  indice_modifier.value = position;
  Prenom.value = tab_contact[position].Prenom;
  nom.value = tab_contact[position].nom;
  tel.value = tab_contact[position].tel;
  btn.innerText = "Mettre a jour";
  btn.classList.remove("btn-success");
  btn.classList.add("btn-warning");
}
function rechercher() { 
    let valeur = document.getElementById("recherche").value.trim().toLowerCase(); 
    tbody.innerHTML = ""; 
    let compteur = 0; 

    tab_contact.forEach((contact, indice) => { 
        if (compteur < 5) { 
            if (contact.Prenom.toLowerCase().startsWith(valeur) || 
                contact.nom.toLowerCase().startsWith(valeur)) { 
                
                tbody.innerHTML += `<tr> // Ajoute une ligne au tableau pour chaque contact correspondant à la recherche
                    <td>${indice + 1}</td> // Affiche l'indice du contact (commençant à 1)
                    <td>${contact.Prenom}</td> // Affiche le prénom du contact
                    <td>${contact.nom}</td> // Affiche le nom du contact
                    <td>${contact.tel}</td>// Affiche le numéro de téléphone du contact
                    <td>
                        <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">✏️</button> // Bouton pour modifier le contact
                        <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact('${indice}')">❌</button> // Bouton pour supprimer le contact
                    </td>
                </tr>`;
                compteur++; 
            }
        }
    });

    if (compteur == 0 && valeur != "") {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">Aucun contact trouvé</td></tr>`; 

    }
}
function remplir_table() {
  tbody.innerHTML = "";
  const totalPages = Math.max(1, Math.ceil(tab_contact.length / PAR_PAGE));
  if (pageCourante > totalPages) pageCourante = totalPages;

  const debut = (pageCourante - 1) * PAR_PAGE;
  const page  = tab_contact.slice(debut, debut + PAR_PAGE);

  page.forEach((contact, i) => {
    const indice = debut + i;
    tbody.innerHTML += `
      <tr>
        <td>${indice + 1}</td>
        <td>${contact.Prenom}</td>
        <td>${contact.nom}</td>
        <td>${contact.tel}</td>
        <td>
          <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">🖍️</button>
          <button class="btn btn-sm btn-outline-danger" onclick="Supprimer_contact('${indice}')">❌</button>
        </td>
      </tr>`;
  });

  document.getElementById("pageInfo").textContent = `Page ${pageCourante} / ${totalPages}`;
  document.getElementById("btnPrec").disabled = pageCourante === 1;
  document.getElementById("btnSuiv").disabled = pageCourante === totalPages;
}

function changerPage(dir) {
  const total = Math.ceil(tab_contact.length / PAR_PAGE);
  pageCourante = Math.min(Math.max(1, pageCourante + dir), total);
  remplir_table();
}