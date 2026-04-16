import { db } from "../../firebase/config.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const galleryGrid = document.getElementById("galleryGrid");

onSnapshot(collection(db, "gallery"), (snapshot) => {

  galleryGrid.innerHTML = "";

  snapshot.forEach((doc) => {
    const data = doc.data();

    galleryGrid.innerHTML += `
      <div class="skill-card" data-category="${data.category}">
        <img src="${data.imageUrl}" alt="${data.title}">
        <h3>${data.title}</h3>
      </div>
    `;
  });

});

       function filterGallery(category) {
            const cards = document.querySelectorAll(".skill-card");

            cards.forEach(card => {
                const type = card.getAttribute("data-category");

                if (category === "all" || type === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }