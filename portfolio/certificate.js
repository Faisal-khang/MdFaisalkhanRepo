// Certificates data (You can add more here)
const certificates = [
  {
    title: "Java Programming Certificate",
    image: "images/java-cert.jpg",
    description: "Certified in Java programming with strong knowledge of OOP, data structures, and algorithms."
  },
  {
    title: "Web Development Certificate",
    image: "images/webdev-cert.jpg",
    description: "Successfully completed training in HTML, CSS, JavaScript, and React for front-end development."
  },
  {
    title: "Database Management Certificate",
    image: "images/dbms-cert.jpg",
    description: "Certified in relational databases, SQL queries, and database optimization techniques."
  }
];

// Load certificates into the page
window.onload = () => {
  const gallery = document.getElementById("certificate-gallery");

  certificates.forEach(cert => {
    const card = document.createElement("div");
    card.classList.add("certificate-card");

    card.innerHTML = `
      <img src="${cert.image}" alt="${cert.title}">
      <div class="certificate-content">
        <h3>${cert.title}</h3>
        <p>${cert.description}</p>
      </div>
    `;

    gallery.appendChild(card);
  });
};
