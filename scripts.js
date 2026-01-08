// JavaScript is used to make your website interactive. It has very similar syntax as Java but functions slightly differently.
// This is what a comment in a JavaScript file looks like.
// The compiler does not read the comment, allowing you to write English in your code.
// Click "Ctrl" + "/" to create a comment in any file type


function changeColor() {
    // this grabs the HTML element you want to manipulate by using
    // the id you assigned to the element
    const element = document.getElementById("main");

    // this creates a random number between 1 and 5
    // The "Math" class is a utility class that provides functions 
    // that can make your program easier to create.
    let num = Math.floor(Math.random() * 5);

    // this executes different functions depending on what
    // "num" equals to make the website change colors
    switch(num) {
        case 1:
            // you address the element, then ".style" addresses the 
            // style attributes. ".backgroundColor"
            // specifically addresses the background color attribute
            // which can then be reassigned to another color using the "=".
            element.style.backgroundColor = "#0095ffff";
            break;
        case 2:
            element.style.backgroundColor = "#ff0000ff";
            break;
        case 3:
            element.style.backgroundColor = "#f700ffff";
            break;
        case 4: 
            element.style.backgroundColor = "#fbff00ff";
            break;
        default:
            element.style.backgroundColor = "#0b9e00ff";
    }
}