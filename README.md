# 🎓 Campus Lost & Found Portal

A web-based Campus Lost & Found Portal designed to help students and faculty report, search, and recover lost belongings within a college campus.

The platform provides a simple and user-friendly interface where anyone can report lost or found items, upload item images, search for belongings, and claim found items.

## 📌 Project Overview

Losing personal belongings on campus is a common problem for students. Sometimes, students find items but cannot identify their owners.

The **Campus Lost & Found Portal** provides a centralized digital platform to solve this problem. It makes the process of reporting and recovering belongings easier, faster, and more organized.

## 🎯 Objectives

- Develop a digital platform for campus lost and found management.
- Allow users to report lost and found items.
- Provide search and filtering functionality.
- Allow users to claim found items.
- Store item information using Local Storage.
- Integrate Geolocation API to fetch the user's location.
- Create a responsive and user-friendly interface.

## ✨ Features

- **Report Lost Items:** Submit details of missing belongings.
- **Report Found Items:** Report items found around the campus.
- **Image Upload:** Upload images of reported items.
- **Search Items:** Search items by their names.
- **Filter Items:** Filter items by Lost or Found categories.
- **Claim Items:** Claim available found items.
- **Delete Reports:** Delete reports after verifying the reporter's entered name.
- **Location Detection:** Fetch the user's location using Geolocation API.
- **Days Ago:** Display how many days ago an item was reported.
- **Dashboard Statistics:** Display total, lost, found, and claimed items.
- **Local Storage:** Save application data in the browser.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and functionality |
| DOM Manipulation | Dynamic webpage updates |
| Arrays and Objects | Store and manage item information |
| Local Storage | Save and retrieve item records |
| Fetch API | Retrieve location information |
| Geolocation API | Obtain user's geographical coordinates |
| Git & GitHub | Version control and source code management |

## 📂 Project Structure

```text
Campus-Lost-and-Found/
│
├── index.html
│
├── style.css
│
├── script.js
│
└── README.md
```

## ⚙️ Application Functionality

### 1. Create – Report Items
Users can submit item details such as item name, type, location, reporter name, and image.

### 2. Read – Display Items
Reported items are dynamically displayed in the item gallery. Users can search and filter available items.

### 3. Update – Claim Items
Users can claim found items. The system updates the claim status and records the claimed date and claimant name.

### 4. Delete – Remove Reports
The original reporter's entered name is checked before allowing deletion.

## 💾 Data Management

The application uses JavaScript objects and arrays to store item information.

Example item object:

```javascript
const item = {
    id: 101,
    itemName: "Black Wallet",
    type: "Found",
    location: "College Library",
    date: new Date().toISOString(),
    claimed: false,
    claimedDate: null,
    reporter: "Student123",
    image: ""
};
```

Local Storage is used to preserve item records even after the browser is refreshed.

## 🌍 API Integration

The project integrates:

- **Geolocation API:** Retrieves the user's latitude and longitude after permission is granted.
- **OpenStreetMap Nominatim API:** Uses Fetch API to convert coordinates into a readable address.

Error handling is implemented using `try-catch` and Geolocation error callbacks.

## 🚀 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/manyasaini696-coder/campus-lost-and-found-portal.git
```

2. Open the project folder:

```bash
cd campus-lost-and-found-portal
```

3. Open the folder in Visual Studio Code.

4. Run `index.html` using the Live Server extension.

5. Allow location permission when using the location detection feature.

## 🧪 Testing

The following functionalities can be tested:

- Reporting Lost and Found items.
- Form validation.
- Image uploading.
- Searching and filtering items.
- Claiming found items.
- Deleting reports.
- Local Storage persistence.
- Location fetching.
- Dashboard statistics.

## 🔮 Future Enhancements

- Student registration and login system.
- Backend database integration.
- Admin dashboard for managing reports.
- Email notifications for item claims.
- Real-time communication between students.
- Secure authentication and reporter ownership verification.

## ⚠️ Current Limitations

- Data is stored in browser Local Storage and is not shared between different devices.
- The current reporter-name verification is a basic demonstration, not secure authentication.
- A backend database and login system are required for a real multi-user campus deployment.

## 🎓 Academic Project

**Project Name:** Campus Lost & Found Portal  
**Project Type:** Web Development Foundations  
**Development:** HTML5, CSS3 and JavaScript  
**Version Control:** Git and GitHub

## 👩‍💻 Developer

Developed as an individual academic project to demonstrate practical applications of frontend web development concepts.

---

**CampusFind – Helping Students Find What They Have Lost!** 🔍
