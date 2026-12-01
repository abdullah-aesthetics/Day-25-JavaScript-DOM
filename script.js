// ==================================================
// Dynamic List - DOM Selection & Manipulation
// Day 25 - JavaScript DOM
// ==================================================


// ---------- 1. THE DATA ----------
// The items live in a JavaScript array, not in the HTML
const topics = [
    "HTML and CSS",
    "Flexbox and Grid",
    "JavaScript Basics",
    "Arrays and Objects",
    "ES Modules",
    "DOM Manipulation"
];


// ---------- 2. SELECT ELEMENTS ----------
// getElementById finds one element by its id
const listContainer = document.getElementById("topic-list");

// querySelector finds the first element that matches a CSS selector
const pageTitle = document.querySelector("#page-title");
const statusMessage = document.querySelector("#status");
const resourceLink = document.querySelector("#resource-link");


// ---------- 3. CREATE THE LIST ITEMS ----------
// forEach runs once for every topic in the array
topics.forEach((topic, index) => {
    // createElement makes a new <li> in memory. It is not on the page yet
    const listItem = document.createElement("li");

    // textContent sets the text inside the element
    listItem.textContent = topic;

    // setAttribute adds an attribute: <li data-number="1">. The CSS shows this number in a circle
    listItem.setAttribute("data-number", index + 1);

    // append puts the new <li> inside the container, so it appears on the page
    listContainer.append(listItem);
});


// ---------- 4. CHANGE TEXT AND CSS CLASSES ----------
// Change the text of the heading
pageTitle.textContent = "My JavaScript Learning Topics";

// innerHTML can also insert HTML tags. Only use it with text you wrote yourself, never with user input
statusMessage.innerHTML = "Showing <strong>" + topics.length + "</strong> topics created by JavaScript";

// classList.add adds a CSS class. Here the last item gets the "highlight" class
const allItems = listContainer.querySelectorAll("li");
const lastItem = allItems[allItems.length - 1];
lastItem.classList.add("highlight");


// ---------- 5. READ AND MODIFY ATTRIBUTES ----------
// getAttribute reads a value. The HTML started with data-count="0"
console.log("data-count before:", listContainer.getAttribute("data-count"));

// setAttribute changes it
listContainer.setAttribute("data-count", topics.length);
console.log("data-count after:", listContainer.getAttribute("data-count"));

// Change the link's href attribute (it was "#" in the HTML) and make it open in a new tab
resourceLink.setAttribute("href", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model");
resourceLink.setAttribute("target", "_blank");
console.log("Link href is now:", resourceLink.getAttribute("href"));
