let boldText = document.getElementById("bold");
let italicText = document.getElementById("italic");
let underlined = document.getElementById("underline");
let textArea = document.getElementById("text");
let caseSelect = document.getElementById("case");
let fontSelect = document.getElementById("fonts");
let colors = document.getElementById("text-color");
let size = document.getElementById("size");

function bold() {
    if (textArea.style.fontWeight === "bold") {
        textArea.style.fontWeight = "normal";
        boldText.classList.remove("active");
    }
    else {
        textArea.style.fontWeight = "bold";
        boldText.classList.add("active");
    }
}

function italic() {
    if (textArea.style.fontStyle === "italic") {
        textArea.style.fontStyle = "normal";
        italicText.classList.remove("active");
    }
    else {
        textArea.style.fontStyle = "italic";
        italicText.classList.add("active");
    }

}

function underline() {
    if (textArea.style.textDecoration === "underline") {
        textArea.style.textDecoration = "none";
        underlined.classList.remove("active");
    }
    else {
        textArea.style.textDecoration = "underline";
        underlined.classList.add("active");
    }
}

function changeUnderlineStyle() {

    let style =
        document.getElementById("underlineStyle").value;

    textArea.style.textDecorationLine = "underline";
    textArea.style.textDecorationStyle = style;

}

function changeCase() {

    if (caseSelect.value === "uppercase") {
        textArea.value = textArea.value.toUpperCase();
    }

    else if (caseSelect.value === "lowercase") {
        textArea.value = textArea.value.toLowerCase();
    }
    else {
        let words = textArea.value.split(" ");

        let capitalized = words.map(function (word) {

            return word.charAt(0).toUpperCase() +
                word.slice(1).toLowerCase();

        });

        textArea.value = capitalized.join(" ");
    }
}
function changeFonts() {
    if (fontSelect.value === "") {
        return;
    } else if (fontSelect.value === 'josefin-sans') {
        textArea.style.fontFamily = "Josefin Sans";
    } else if (fontSelect.value === 'space-mono') {
        textArea.style.fontFamily = "Space Mono";
    } else if (fontSelect.value === 'poppins') {
        textArea.style.fontFamily = "poppins";
    } else if (fontSelect.value === "roboto") {
        textArea.style.fontFamily = "Roboto Slab";
    } else if (fontSelect.value === "georgia") {
        textArea.style.fontFamily = "Georgia";
    } else if (fontSelect.value === "times new roman") {
        textArea.style.fontFamily = "Times New Roman";
    } else {
        textArea.style.fontFamily = "Montserrat";
    }
}

function changeColors() {
    textArea.style.color = colors.value;
}

function changeSize() {
    textArea.style.fontSize = size.value + "px";
}

function clearText() {
    textArea.value = "";
    document.getElementById("charCount").innerHTML = 0;
    document.getElementById("wordCount").innerHTML = 0;
}

function reverseText() {
    textArea.value = textArea.value.split("").reverse().join("");
}

function removeSpaces() {

    let text = textArea.value.trim();

    textArea.value =
        text.split(/\s+/).join(" ");
}

function randomSize() {

    let random =
        Math.floor(Math.random() * 21) + 12;

    textArea.style.fontSize =
        random + "px";

}

function randomColor() {

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    textArea.style.color =
        `rgb(${r}, ${g}, ${b})`;

}

function countChar() {
    let text = document.getElementById("text").value;

    document.getElementById("charCount").innerHTML = text.length;
}

function countWords() {
    let text = document.getElementById("text").value.trim();
    if(text === ""){
        document.getElementById("wordCount").innerHTML = 0;
        return;
    }
    let words = text.split(/\s+/);
    document.getElementById("wordCount").innerHTML = words.length;
}
