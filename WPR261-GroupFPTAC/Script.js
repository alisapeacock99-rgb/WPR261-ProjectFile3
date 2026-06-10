//MEMBERS:
//Alisa Peacock - Student Id: 601813
//Letlantheng Lerato Shai - Student Id: 578284
//Ryan Matthews --> Did not take part in project.

// Elements
let gadgetList = document.getElementById("gadgetList");
let searchButton = document.getElementById("searchBtn");
let searchInput = document.getElementById("searchInput");
let details = document.getElementById("details");
let favorites = document.getElementById("favorites");

//Data
let gadgets = 
[
    {
        id: 1,
        name: "Samsung Galaxy S23",
        type: "smartphone",
        description: "6.1″ display, Snapdragon 8 Gen 2 chipset, 3900 mAh battery, 512 GB storage, 8 GB RAM, Corning Gorilla Glass Victus 2",
        price: "R18 000",
        image: "images/SgalaxyS23.png"
    },
    {
        id: 2,
        name: "Apple iPhone 16",
        type: "smartphone",
        description: "6.3″ display, Apple A18 Pro chip, 4000 mAh battery, 1 TB storage, 8 GB RAM, Ceramic Shield front and back",
        price: "R19 499",
        image: "images/Aiphone16.png"
    },
    {
        id: 3,
        name: "Samsung Galaxy A36",
        type: "smartphone",
        description: "6.6″ display, Exynos 1380 chipset, 5000 mAh battery, 256 GB storage, 8 GB RAM, Corning Gorilla Glass 5",
        price: "R6 499",
        image: "images/SgalaxyA36.png"
    },
    {
        id: 4,
        name: "ASUS Zenbook 14 Snapdragon® X Plus",
        type: "laptop",
        description: "14″ FHD+ OLED display, Qualcomm Snapdragon XPlus (8‑core up to 3.2GHz, 45TOPS NPU), up to 32GB LPDDR5x RAM, up to 1TB PCIe4.0 SSD, 70Whr battery (≈32h video), weight ≈980g, Ceraluminum chassis",
        price: "R24 999",
        image: "images/Azen14.png"
    },
    {
        id: 5,
        name: "Apple MacBook Air 15",
        type: "laptop",
        description: "15.3″ Liquid Retina IPS display (2880×1864, 500nits, P3), Apple M4 (10‑core CPU/GPU, 16‑core Neural Engine), 16GB unified memory, 256GB SSD, 66.5Whr battery (≈18h), MagSafe, 2×Thunderbolt/USB‑4, 12MP Center‑Stage camera",
        price: "R28 999",
        image: "images/AbookAir15.png"
    },
    {
        id: 6,
        name: "Asus Vivobook Go Intel® Core™ i3-N305",
        type: "laptop",
        description: "15.6″ FHD display, Intel Core i3‑N305 (1.8GHz base, up to 3.8GHz Turbo, 8 cores/8 threads), 42Whr battery, 512GB PCIe3.0 SSD, 8GB DDR4 RAM, anti‑glare panel",
        price: "R8 499",
        image: "images/Ainteli3.png"
    },

];

function searchGadget() {
    let query = searchInput.value.toLowerCase(); //Create variable "query" to store what the user has entered (searchinput).
    //Filter trough an array --> https://www.w3schools.com/jsref/jsref_filter.asp
    let filter = gadgets.filter(g => // .filter will allow us to perform an operation on the array called "gadgets". g representing gadgets filter will go though the items and return only the values that are true.
        g.name.toLowerCase().includes(query) || g.type.toLowerCase().includes(query) // This will be used to check wether input(query) string entered is similar to a name or type in the gadget array.
    );
    loadGadgets(filter);
}
searchButton.addEventListener("click", searchGadget)
//Another method for search
/*
/Adding an Event listener to the search button - indicating that if the user "click" on the button a certain function ("=>") will be executed.
searchButton.addEventListener("click", () => {
    let query = searchInput.value.toLowerCase(); //Create variable "query" to store what the user has entered (searchinput).
    let filter = gadgets.filter(g => // .filter will allow us to perform an operation on the array called "gadgets". g representing gadgets filter will go though the items and return only the values that are true.
        g.name.toLowerCase().includes(query) || g.type.toLowerCase().includes(query) // This will be used to check wether input(query) string entered is similar to a name or type in the gadget array.
    );
    renderGadgets(filter);
});
*/
// Creating an function to call on the list (gadgets Array). --> https://stackoverflow.com/questions/33198429/how-to-print-elements-from-an-array-with-javascript
function loadGadgets(gadgets) {
    gadgetList.innerHTML = ""; //gadgetList is a section in the main of index.htlm - "" allow us to clear the container in order to avoid duplicates.
    gadgets.forEach(gadget => { //list.foreach allow us to iterate through each "gadget" in list(gadgets Array). --> https://www.geeksforgeeks.org/how-to-creating-html-list-from-javascript-array/
        let itemBlock = document.createElement("div"); //creating a new container (<div>) element to act as an visual block for displaying gadget information. --> https://www.w3schools.com/jsref/met_document_createelement.asp
        itemBlock.className = "gadget-card"; //assigning it a class name so that it can be styled in CSS
        itemBlock.innerHTML = `<h3>${gadget.name}</h3><p>${gadget.price}</p>`// allow us to display information in our visual block(itemBlock)
        itemBlock.addEventListener("click", () => showDetails(gadget)); // the Event listener will allow us to click on the visual block and pass the current gadget details to be displayed in more detail.
        gadgetList.appendChild(itemBlock); //this will add our itemBlock to the DOM inside gadgetList(id) container - allowing our itemBlock to display in our webpage.
    });
};
loadGadgets(gadgets);//load gadgets

//defailt value for variable "currentlyShownId" --> https://stackoverflow.com/questions/6242976/javascript-hide-show-element
let currentlyShownId = null; 
// Creating an function that will show more details on an object the user selected
function showDetails(gadget){
    //if gadget is currently displayed...
    if(currentlyShownId === gadget.id){
       //then hide the gadget information by setting details to none.
        details.style.display = "none";
        //no gadget details are shown meaning "currentlyShownId" = null
        currentlyShownId = null;
        //no detials displayed in index.html
        details.innerHTML = "";
    } else { //if there are no item displayed
        //Details of the gadgets are now displayed by saying "block"
        details.style.display = "block"
        //Details of the gadgets are now displayed and "currentlyShownId" != null
        currentlyShownId = gadget.id;        
        details.innerHTML = //details section in index.html is override with new details.
        `<h2>${gadget.name}</h2>
        <p><strong>Price:</strong> ${gadget.price}</p>
        <p><strong>Description:</strong>
        ${gadget.description}</p>
        <img src="${gadget.image}" alt="${gadget.name}"/>   
        <br/>
        <br/>`
    };

    //Adding the bookmark and print buttons inside the showdetails function or else they will be displayed outside the details block and not inside.

    //Create a bookmark button as it does not already exists in the index.html
    let bookmarkBtn = document.createElement("button"); //--> https://www.w3schools.com/jsref/met_document_createelement.asp
    bookmarkBtn.id = "bookmarkBtn"; //assign a id name to the button
    bookmarkBtn.textContent = "Bookmark"; //the text that will be shown on the button
    details.appendChild(bookmarkBtn); //this will allow us to put the button in detials block
    //Get element called bookmarkBtn and add an event listener to execute an function if the button is clicked.
    bookmarkBtn.addEventListener("click", () => {
        let item = document.createElement("div"); //Create an container (div) to be able to store gadgets to the favorites section
        item.className = "gadget-bookmark"; // This is the classname given to the bookmark item not the button itself
        item.innerHTML = `${gadget.name} - ${gadget.price}`; // Set the HTML content to show the gadget name and price
        favorites.appendChild(item); // Add the new item <div> to the favorites section
    });

    //Create a print button as it does not already exists in the index.html.
    let printBtn = document.createElement("button"); // --> https://www.w3schools.com/jsref/met_document_createelement.asp
    printBtn.id = "printBtn"; //assign a id name to the button.
    printBtn.textContent = "Print"; //the text that will be shown on the button.
    details.appendChild(printBtn); //this will allow us to put the button in detials block.
    //Get element called printBtn and add an event listener to execute an function if the button is clicked.
    printBtn.addEventListener("click", () => {
        let printItem = window.open(); //this allow us to open print winow --> https://www.w3schools.com/jsref/met_win_print.asp
        printItem.document.write(details.innerHTML); //this allow us to print the current gadget details
        printItem.document.close(); //close print window
        printItem.print(); 
    });

}

//Resources
/*
 - https://www.w3schools.com/js/js_htmldom_eventlistener.asp
 - https://www.w3schools.com/js/js_htmldom_html.asp
 - https://www.w3schools.com/js/js_htmldom_css.asp
 - https://www.w3schools.com/js/js_function_parameters.asp
 - https://www.w3schools.com/js/js_object_accessors.asp
 - https://www.w3schools.com/js/js_if_else.asp
 - https://www.w3schools.com/js/js_arrays.asp
 - https://www.w3schools.com/js/js_object_method.asp 
*/






