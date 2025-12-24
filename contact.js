
  const pages = {
    list: document.getElementById("listPage"),
    add: document.getElementById("addPage"),
    view: document.getElementById("viewPage"),
    edit: document.getElementById("editPage")
  };

  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  let currentIndex = null;

  const contactList = document.getElementById("contactList");
  const searchInput = document.getElementById("searchInput");
  const noResult = document.getElementById("noResult");

  function showPage(name) {
    Object.values(pages).forEach(p => p.classList.remove("active"));
    pages[name].classList.add("active");
    if (name === "list") {
      searchInput.value = "";
      renderList();
    }
  }

  function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }

  function renderList(filter = "") {
    contactList.innerHTML = "";

    const filtered = contacts.filter(c =>
      c.name.toLowerCase().includes(filter.toLowerCase())
    );

    if (filtered.length === 0) {
      noResult.style.display = "block";
      noResult.textContent = contacts.length
        ? `No contact found for "${filter}"`
        : "Your contact list is empty. Add a new contact!";
      return;
    }

    noResult.style.display = "none";

    filtered.forEach(c => {
      const li = document.createElement("li");
      const index = contacts.indexOf(c);

      li.innerHTML = `
        <img src="${c.image || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'}">
        <div class="contact-name">${c.name}</div>
      `;

      li.onclick = () => showContact(index);
      contactList.appendChild(li);
    });
  }

  function showContact(i) {
    currentIndex = i;
    const c = contacts[i];

    document.getElementById("viewName").textContent = c.name;
    document.getElementById("viewPhoto").src =
      c.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png";

    document.getElementById("viewPhone").innerHTML =
      `<i class="fa-solid fa-phone"></i> Phone: ${c.phone}`;

    document.getElementById("viewEmail").innerHTML =
      `<i class="fa-regular fa-envelope"></i> Email: ${c.email}`;

    document.getElementById("viewHome").innerHTML =
      `<i class="fa-solid fa-house"></i> Address: ${c.home || "Not provided"}`;

    showPage("view");
  }

  let addImageData = "";
  const addImageInput = document.getElementById("addImageInput");
  const addPreview = document.getElementById("addPreview");

  addImageInput.onchange = () => {
    const file = addImageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      addImageData = e.target.result;
      addPreview.src = addImageData;
    };
    reader.readAsDataURL(file);
  };

  document.getElementById("saveContact").onclick = () => {
    const name = addName.value.trim();
    const phone = addPhone.value.trim();
    const email = addEmail.value.trim();
    const home = addHome.value.trim();

    if (!name || !phone || !email) {
      alert("Fill all required fields");
      return;
    }

    contacts.push({ name, phone, email, home, image: addImageData });
    saveContacts();
    showPage("list");
  };

  document.getElementById("editBtn").onclick = () => {
    const c = contacts[currentIndex];
    editName.value = c.name;
    editPhone.value = c.phone;
    editEmail.value = c.email;
    editHome.value = c.home;
    editPreview.src = c.image || "";
    editImageData = c.image;
    showPage("edit");
  };

  document.getElementById("updateContact").onclick = () => {
    contacts[currentIndex] = {
      name: editName.value,
      phone: editPhone.value,
      email: editEmail.value,
      home: editHome.value,
      image: editImageData
    };
    saveContacts();
    showPage("list");
  };

  document.getElementById("deleteBtn").onclick = () => {
    if (confirm(`Delete contact "${contacts[currentIndex].name}"?`)) {
      contacts.splice(currentIndex, 1);
      saveContacts();
      showPage("list");
    }
  };

  document.getElementById("addBtn").onclick = () => showPage("add");
  document.getElementById("backBtn").onclick = () => showPage("list");
  document.getElementById("backToList1").onclick = () => showPage("list");
  document.getElementById("backToList2").onclick = () => showPage("list");

  searchInput.oninput = e => renderList(e.target.value);

  renderList();

