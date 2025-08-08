/*
Hi Alsso <3 , 

This homework solved by : 

שם: נזאר ג'ראיסי.
ת''ז: 316569748
----------------------------------------
שם: אימן חשאן.
ת''ז: 207605379

Thanks in advance.
*/


// script.js
"use strict";

// ======== Initial Dynamic Contacts ========
const initialContacts = [
  {
    name: "Nizar Jarayse",
    phone: "0526579472",
    address: "Maalot-Tarshiha",    //[0]
    email: "jarayse@gmail.com",
    age: "29",
    notes: "CEO of A&N Project",
    image: "/pictures/Nizar_Jarayse.jpg"
  },
  {
    name: "Aiman Khashan",
    phone: "0543564203",
    address: "Shefa-amr",       //[1]
    email: "aaimn98@gmail.com",
    age: "25",
    notes: "CO-CEO of A&N Project",
    image: "/pictures/Aiman_Khashan.jpg"
  },
  {
    name: "Bayan Khatib",
    phone: "0559180977",
    address: "Tamra",
    email: "khatebbayan19@gmail.com", //[2]
    age: "20",
    notes: "Work - Contact",
    image: "/pictures/Alex.jpg"
  }
];

// ======== Element References ========
// Main list container

// Search input box
const searchBox = document.getElementById("searchBox");

// Buttons
const addContactBtn    = document.getElementById("addContactBtn");
const clearContactsBtn = document.getElementById("clearContactsBtn");
const toggleStyleBtn   = document.getElementById("toggleStyleBtn");

// Modal & form
const pbModal  = document.getElementById("pbModal");
const pbForm   = document.getElementById("pbForm");
const formTitle = document.getElementById("pbFormTitle");
const pbList   = document.getElementById("pbList");

// Form input fields
const formName    = document.getElementById("formName");
const formPhone   = document.getElementById("formPhone");
const formAddress = document.getElementById("formAddress");
const formEmail   = document.getElementById("formEmail");
const formAge     = document.getElementById("formAge");
const formNotes   = document.getElementById("formNotes");
const formImage   = document.getElementById("formImage");
// Other elements
const pbCancelBtn     = document.getElementById("pbCancelBtn");
const pbCounter       = document.getElementById("pbCounter");
const pbEmptyMessage  = document.getElementById("pbEmptyMessage");
const deleteBtn = document.getElementById("");

// State tracking
let editingLi = null;
const defaultImage = "/pictures/istockphoto-1396814518-612x612.jpg";


// Dynamically create and insert <li> elements from initialContacts
const loadInitialContacts = () => {
  initialContacts.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = 
    `<img src="${contact.image || defaultImage}" alt="default image">
      <span class="name">${contact.name}</span>
      <span class="phone">${contact.phone}</span>
      <span class="actions">
        <button onclick="viewContact(this)">ℹ</button>
        <button onclick="editContact(this)">✎</button>
        <button onclick="deleteContact(this)">🗑</button>
      </span>`;
      
    li.dataset.address = contact.address;
    li.dataset.email   = contact.email;
    li.dataset.age     = contact.age;
    li.dataset.notes   = contact.notes;

    pbList.appendChild(li);
    attachHover(li);
  });
};


// == Modal (Add/Edit/View) ==
const editContact   = btn => showModal(btn.closest("li"), false); // Show modal for editing
const viewContact   = btn => showModal(btn.closest("li"), true); // Show modal for viewing

const showModal = (li = null, readOnly = false) => { // Show the modal if (li) {
  pbModal.classList.remove("hidden"); // Show the modal
//show modal for both view and edit
  if (li) { // If editing or viewing an existing contact
    formTitle.textContent = readOnly ? "View Contact" : "Edit Contact";
    formName.value    = li.querySelector(".name").textContent; // Set name field 
    formPhone.value   = li.querySelector(".phone").textContent; // Set phone field
    formAddress.value = li.dataset.address || ""; // Ensure address is set or empty
    formEmail.value   = li.dataset.email   || ""; // Ensure email is set or empty
    formAge.value     = li.dataset.age     || "";  // Ensure age is set or empty
    formNotes.value   = li.dataset.notes   || ""; // Ensure notes are set or empty
    formImage.value   = li.querySelector("img").src || ""; // Set image field
    editingLi = li; // <— track the element itself
  } else {
    formTitle.textContent = "Add Contact";
    pbForm.reset();
    editingLi = null;
  }

  // Disable visiballity form fields if readOnly is true
pbModal.querySelectorAll("input, textarea").forEach(field => {
    field.disabled = readOnly;

    if (readOnly) {
      const isEmpty = !field.value.trim(); // Check if the field is empty
      field.style.display = isEmpty ? "none" : ""; // Hide empty fields in view mode
    } else { // If not readOnly, always show the field
      field.style.display = ""; // Always show in edit/add mode
    }
  });
  // Hide the submit button if readOnly
  pbForm.querySelector("button[type=submit]").style.display = readOnly ? "none" : "";
};



// == Hide Modal Function ==
/** Hide the modal and reset state */
const hideModal = () => {
  pbModal.classList.add("hidden");
  pbForm.reset();
  editingLi = null;
};

// ======== Utility Functions ========
/** Attach hover listeners to a <li> to toggle a 'hovered' background class */
const attachHover = li => {
  li.addEventListener("mouseover", () => li.classList.add("hovered"));
  li.addEventListener("mouseout",  () => li.classList.remove("hovered"));
};

/** Count visible <li> items, update the counter text, and toggle the empty message */
const updateStatus = () => {
  const items = pbList.querySelectorAll("li");
  let visible = 0;
  items.forEach(li => {
    if (li.style.display !== "none") 
      visible++; // Count only visible items
    });
  pbCounter.textContent = `Total: ${visible} contact${visible !== 1 ? "s" : ""}`;
  pbEmptyMessage.classList.toggle("hidden", visible !== 0);
};



/** Sort contacts alphabetically by name */
const sortContacts = () => {
  // Get all <li> elements as an array
  const Oitems = Array.from(pbList.querySelectorAll("li"));
  // Sort by the .name span's textContent (case-insensitive)
  Oitems.sort((a, b) => {
    const nameA = a.querySelector(".name").textContent.toLowerCase();
    const nameB = b.querySelector(".name").textContent.toLowerCase();
    return nameA.localeCompare(nameB);
  });

  Oitems.forEach(li => pbList.appendChild(li));
  updateStatus(); 
};


/** Filter contacts by name as the user types */
const filterContacts = () => {
  const q = searchBox.value.toLowerCase();
  pbList.querySelectorAll("li").forEach(li => {
    const name = li.querySelector(".name").textContent.toLowerCase();
    li.style.display = name.includes(q) ? "" : "none";
  });
  updateStatus();
};

// ======== Contact Action Shortcuts ========
/** Delete a contact when the delete button is clicked */
const deleteContact = btn => {
  const li = btn.closest("li");
  if (confirm("Are you sure you want to delete?")) {
    pbList.removeChild(li);
    updateStatus();
  }
};

// ======== Form Submission ========
/** Handle form submission for adding or editing a contact */
pbForm.onsubmit = e => {
  e.preventDefault();

  const name  = formName.value.trim();
  const phone = formPhone.value.trim();
  const addr  = formAddress.value.trim();
  const email = formEmail.value.trim();
  const age   = formAge.value.trim();
  const notes = formNotes.value.trim();
  const img   = formImage.value.trim() || defaultImage;

  if (!name || !phone) {
    alert("Name and Phone are required.");
    return;
  }
  // Validate phone number
  // This will ensure that the phone number is at least 10 digits long
  // and is a valid number
if(isNaN(phone) || phone.length < 10) {
alert("Please enter a valid phone number with at least 10 digits.");
return;
};
// Normalize the name for duplicate checking
// This will ensure that the comparison is case-insensitive and ignores leading/trailing spaces
const items = pbList.querySelectorAll("li");
const newNameNorm = name.trim().toLowerCase();
const newPhoneNorm = phone.trim();

for (const li of items) {
  const liNameNorm = li.querySelector(".name").textContent.trim().toLowerCase();
  const liPhoneNorm = li.querySelector(".phone").textContent.trim();
  if (li !== editingLi && liNameNorm === newNameNorm) {
    alert("This Name already exists.");
    return;
  }
  if (li !== editingLi && liPhoneNorm === newPhoneNorm) {
    alert("This phone number already exists.");
    return;
  }
} 


  // Create the HTML for the contact item
  // This will create a new <li> element with the contact details
  let html =
  `<img src="${img}" alt="${name}">
    <span class="name">${name}</span>
    <span class="phone">${phone}</span>
    <span class="actions">
      <button onclick="viewContact(this)">ℹ</button>
      <button onclick="editContact(this)">✎</button>
      <button onclick="deleteContact(this)">🗑</button>
    </span>`;

  if (editingLi) {
  editingLi.innerHTML = html;
  editingLi.dataset.address = addr;
  editingLi.dataset.email   = email;
  editingLi.dataset.age     = age;
  editingLi.dataset.notes   = notes;
} else {
  const li = document.createElement("li");
  li.innerHTML = html;
  li.dataset.address = addr;
  li.dataset.email   = email;
  li.dataset.age     = age;
  li.dataset.notes   = notes;
  pbList.appendChild(li);
  attachHover(li);
}

  hideModal();
  updateStatus();
  sortContacts();
};


// ======== Control Wiring ========
// Attach event listeners to buttons and inputs
addContactBtn.onclick = () => showModal();
pbCancelBtn.onclick      = hideModal; // Hide the modal
// Clear all contacts
// This function clears the contact list and updates the status
clearContactsBtn.onclick = () => {
  if(confirm("are you sure you want to delete all phonebook contacts on records?"))
  pbList.innerHTML = "";
  updateStatus() // Update the status which will update the counter and empty message
};

// Filter contacts as the user types
// This function filters the contact list based on the search input
searchBox.oninput = filterContacts;
toggleStyleBtn.onclick   = () => document.body.classList.toggle("fancy-style");

// ======== Initialization ========
// Initialize the contact list and attach hover listeners
// This function runs when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  loadInitialContacts();
  pbList.querySelectorAll("li").forEach(attachHover);
  updateStatus();
  sortContacts();
});
