# GDG DevFest 2025 Event Page Prototype

This project is a mini interactive webpage designed to showcase a fictional GDG (Google Developers Group) event, **GDG DevFest 2025**. It tests core frontend skills including HTML semantics, responsive CSS design, JavaScript interactivity, and UI/UX implementation.

## 🚀 Features Implemented

| Feature | Implementation |
| :--- | :--- |
| **Semantic Structure** | Built using HTML5 elements (`<header>`, `<main>`, `<section>`, `<footer>`). |
| **Interactive Elements** | **Dynamic Content:** A JavaScript-controlled **"View Full Schedule"** button that toggles the visibility of the detailed schedule. |
| **Button Click Effects** | **CSS Transitions** and the `:active` pseudo-class provide visual feedback (scaling/depressing) on button clicks. |
| **Form Interaction** | Mock **Registration Form** submission using JavaScript to prevent reload and display a confirmation message. |
| **Animations/Transitions** | Smooth **CSS Transitions** are used for dynamic content display (`max-height` and `opacity`), and a subtle **CSS Keyframe Animation** provides a page fade-in effect on load. |
| **Responsive Design** | Uses **CSS Flexbox** for layout and **Media Queries** to stack sections vertically, ensuring full functionality and readability on screen sizes below $768px$ (mobile). |
| **Design** | Utilizes a **"Cyber Sunset"** color palette (Deep Purple, Vibrant Teal, Hot Pink) with a dark background for a professional, high-contrast, and modern UI/UX. |

## 📁 Project Structure

```
gdg_task1/
├── assets/
│   └── gdg_logo.webp  (Logo image used in the header)
├── index.html         (The main structure of the webpage)
├── style.css          (All styling, responsiveness, and transitions)
├── script.js          (The JavaScript logic for interactivity)
└── README.md          (This documentation file)
```

## 🛠️ How to Run

1. **Clone the Repository:**
	```bash
	git clone [YOUR_GITHUB_REPO_LINK]
	```
2. **Navigate:** Go to the project directory.
3. **Launch:** Simply open the **`index.html`** file in any modern web browser (Chrome, Firefox, Edge, etc.). No server environment is required.

## 📄 Mock Data Used

The following mock data is displayed on the page:

* **Event Name:** GDG DevFest 2025 - Ignite Your Tech Journey!
* **Date:** October 26, 2025
* **Time:** 9:00 AM - 5:00 PM
* **Location:** Tech Hub Convention Center, Hall A
* **Mock Schedule:** Includes placeholder slots for a Keynote, Tracks, Lunch, and Workshops.
