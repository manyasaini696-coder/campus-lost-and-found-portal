
// ======================================
// CAMPUS LOST AND FOUND PORTAL
// ======================================

// Get HTML elements
const itemForm = document.getElementById("itemForm");
const itemGallery = document.getElementById("itemGallery");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");

const locationInput = document.getElementById("location");
const locationBtn = document.getElementById("locationBtn");

const itemImage = document.getElementById("itemImage");

// ======================================
// ARRAY AND OBJECT
// ======================================

// Retrieve items from Local Storage
let items = JSON.parse(localStorage.getItem("campusItems")) || [];

// Save data
function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

// ======================================
// CREATE - REPORT ITEM
// ======================================

itemForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const itemName = document.getElementById("itemName").value.trim();
    const type = document.getElementById("itemType").value;
    const location = locationInput.value.trim();

    // Preserve the reporter name entered in the form
    const reporter = document.getElementById("reporter").value.trim();

    const file = itemImage.files[0];

    // Validation
    if (!itemName || !location || !reporter) {
        alert("Please fill all required fields.");
        return;
    }

    if (type !== "Lost" && type !== "Found") {
        alert("Item type must be Lost or Found.");
        return;
    }

    // Handle image
    if (file) {

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Image must be smaller than 2 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            reportItem(itemName, type, location, reporter, reader.result);
        };

        reader.readAsDataURL(file);

    } else {
        reportItem(itemName, type, location, reporter, "");
    }

});

// ======================================
// REPORT ITEM FUNCTION
// ======================================

function reportItem(itemName, type, location, reporter, image) {

    const newItem = {

        id: Date.now(),

        itemName: itemName,

        type: type,

        location: location,

        date: new Date().toISOString(),

        claimed: false,

        claimedDate: null,

        claimedBy: null,

        // Store original reporter name for deletion verification
        reporter: reporter.trim(),

        image: image

    };

    // Add object to array
    items.push(newItem);

    // Save in Local Storage
    saveItems();

    // Update webpage
    displayItems();

    // Reset form
    itemForm.reset();

    alert("Item reported successfully!");

}

// ======================================
// READ - DISPLAY ITEMS
// ======================================

function displayItems() {

    itemGallery.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedType = filterType.value;

    // FILTER - Search and filter unclaimed items
    const filteredItems = items.filter(function(item) {

        const matchesSearch =
            item.itemName.toLowerCase().includes(searchValue);

        const matchesType =
            selectedType === "All" || item.type === selectedType;

        return !item.claimed && matchesSearch && matchesType;

    });

    // MAP - Create a list of visible item names
    const visibleItemNames = filteredItems.map(function(item) {
        return item.itemName;
    });

    console.log("Visible item names:", visibleItemNames);

    if (filteredItems.length === 0) {

        itemGallery.innerHTML =
            '<p class="empty-message">No available items found.</p>';

    }

    filteredItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "item-card";

        const imageSource = item.image || "";

        const imageHTML = imageSource
            ? `<img src="${imageSource}" alt="Item image">`
            : `<div class="image-placeholder">No Image Available</div>`;

        const daysAgo = getDaysAgo(item.date);

        const claimButton = item.type === "Found"
            ? `<button class="claim-btn" data-action="claim" data-id="${item.id}">Claim</button>`
            : "";

        // Delete button - reporter name verification required
        const deleteButton = `
            <button class="delete-btn"
                data-action="delete"
                data-id="${item.id}">
                Delete
            </button>
        `;

        card.innerHTML = `

            ${imageHTML}

            <div class="item-details">

                <span class="tag ${escapeHTML(item.type)}">
                    ${escapeHTML(item.type)}
                </span>

                <h3>${escapeHTML(item.itemName)}</h3>

                <p><strong>Location:</strong> ${escapeHTML(item.location)}</p>

                <p><strong>Reported by:</strong> ${escapeHTML(item.reporter)}</p>

                <p><strong>Date:</strong> ${new Date(item.date).toLocaleDateString()}</p>

                <p><strong>Posted:</strong> ${daysAgo}</p>

                <div class="card-buttons">

                    ${claimButton}

                    ${deleteButton}

                </div>

            </div>

        `;

        itemGallery.appendChild(card);

    });

    updateStatistics();

}

// ======================================
// PREVENT HTML INJECTION
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];

    });

}

// ======================================
// DAYS AGO FUNCTION
// ======================================

function getDaysAgo(date) {

    const currentDate = new Date();

    const itemDate = new Date(date);

    const difference = currentDate - itemDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (days === 0) {
        return "Today";
    }

    if (days === 1) {
        return "1 day ago";
    }

    return days + " days ago";

}

// ======================================
// UPDATE - CLAIM ITEM
// ======================================

function claim(id) {

    const item = items.find(function(item) {
        return item.id === id;
    });

    if (!item) {
        alert("Item not found.");
        return;
    }

    if (item.type !== "Found" || item.claimed) {
        alert("This item cannot be claimed.");
        return;
    }

    // Ask claimant name
    const claimantName = prompt("Enter your name to claim this item:");

    if (!claimantName || !claimantName.trim()) {
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to claim this item?"
    );

    if (confirmation) {

        item.claimed = true;

        item.claimedDate = new Date().toISOString();

        item.claimedBy = claimantName.trim();

        saveItems();

        displayItems();

        alert("Item claimed successfully!");

    }

}

// ======================================
// DELETE - REPORTER ONLY
// ======================================

function deleteItem(id) {

    // Find the selected item
    const item = items.find(function(item) {
        return item.id === id;
    });

    if (!item) {
        alert("Item not found.");
        return;
    }

    // Check that the original reporter name exists
    if (!item.reporter || !item.reporter.trim()) {
        alert("Reporter information is unavailable. Item cannot be deleted.");
        return;
    }

    // Ask for the original reporter's name
    const enteredName = prompt(
        "Enter the original reporter's name to delete this item:"
    );

    // Cancel if the user presses Cancel or enters nothing
    if (enteredName === null || !enteredName.trim()) {
        alert("Deletion cancelled. Reporter name is required.");
        return;
    }

    // Compare names without considering uppercase/lowercase
    const originalReporter = item.reporter.trim().toLowerCase();

    const providedReporter = enteredName.trim().toLowerCase();

    // Verify reporter ownership
    if (providedReporter !== originalReporter) {

        alert("Incorrect reporter name! Only the original reporter can delete this item.");

        return;
    }

    // Ask for final confirmation
    const confirmation = confirm(
        "Reporter verified successfully. Are you sure you want to delete this item?"
    );

    if (confirmation) {

        // DELETE - Remove item from array
        items = items.filter(function(item) {
            return item.id !== id;
        });

        // Update Local Storage
        saveItems();

        // Refresh gallery and dashboard
        displayItems();

        alert("Item deleted successfully!");

    }

}

// ======================================
// EVENT DELEGATION - CLAIM AND DELETE
// ======================================

itemGallery.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "claim") {
        claim(id);
    }

    if (button.dataset.action === "delete") {
        deleteItem(id);
    }

});

// ======================================
// SEARCH AND FILTER
// ======================================

searchInput.addEventListener("input", displayItems);

filterType.addEventListener("change", displayItems);

// ======================================
// DASHBOARD STATISTICS - REDUCE
// ======================================

function updateStatistics() {

    // REDUCE - Calculate all statistics in one pass
    const statistics = items.reduce(function(result, item) {

        result.total++;

        if (item.claimed) {

            result.claimed++;

        } else if (item.type === "Lost") {

            result.lost++;

        } else if (item.type === "Found") {

            result.found++;

        }

        return result;

    }, {

        total: 0,
        lost: 0,
        found: 0,
        claimed: 0

    });

    // Update dashboard
    document.getElementById("totalItems").textContent =
        statistics.total;

    document.getElementById("lostItems").textContent =
        statistics.lost;

    document.getElementById("foundItems").textContent =
        statistics.found;

    document.getElementById("claimedItems").textContent =
        statistics.claimed;

}

// ======================================
// GEOLOCATION API + FETCH API
// ======================================

locationBtn.addEventListener("click", getLocation);

async function getLocation() {

    const status = document.getElementById("locationStatus");

    if (!navigator.geolocation) {

        status.textContent = "Geolocation is not supported.";

        return;

    }

    status.textContent = "Fetching location...";

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            try {

                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                );

                if (!response.ok) {
                    throw new Error("Location API request failed.");
                }

                const data = await response.json();

                locationInput.value =
                    data.display_name || `${latitude}, ${longitude}`;

                status.textContent = "Location fetched successfully!";

            }

            catch(error) {

                console.error(error);

                locationInput.value =
                    `${latitude}, ${longitude}`;

                status.textContent =
                    "Address unavailable. Coordinates added instead.";

            }

        },

        function(error) {

            status.textContent =
                "Unable to fetch location. Allow location permission.";

            console.error(error);

        },

        {
            enableHighAccuracy: false,
            timeout: 10000
        }

    );

}

// ======================================
// INITIALIZE APPLICATION
// ======================================

displayItems();
