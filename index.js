
const totalCounterElement = document.getElementById("total-counter")
const textareaElement = document.getElementById("textarea")
const remainingCounterElement = document.getElementById("remaining-counter")


// console.log(totalCounterElement)

textareaElement.addEventListener("keyup", updateCounter)

function updateCounter(){
    totalCounterElement.innerText = textareaElement.value.length;
    remainingCounterElement.innerText = textareaElement.getAttribute("maxlength") - textareaElement.value.length;

    console.log(textareaElement.getAttribute("maxlength") - textareaElement.value.length)
}

updateCounter();




