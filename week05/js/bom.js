const input = document.querySelector("#favchap");
const button = document.querySelector("button");
const list = document.querySelector("#list");

let chaptersArray = getChapterList() || [];

chaptersArray.forEach(chapter => {
    displayList(chapter);
});


button.addEventListener("click", function () {
    if (input.value.trim() !== "") {
        displayList(input.value);
        chaptersArray.push(input.value);
        setChapterList();
        input.value = "";
        input.focus();


    } else {
        // console.log("You cannot enter an empty chapter.");
        input.focus();
    }
});

function displayList(item) {

    const li = document.createElement("li");
    const deleteButton = document.createElement("button");

    li.textContent = item; // maybe item.value here?
    deleteButton.textContent = "❌";
    deleteButton.setAttribute("aria-label", "Remove");
    deleteButton.setAttribute("id", "close-button");

    li.append(deleteButton);
    list.append(li);

    deleteButton.addEventListener("click", function () {
        list.removeChild(li);
        deleteChapter(li.textContent);
        input.focus();
    });

    input.value = "";
    input.focus();
}

function setChapterList() {
    localStorage.setItem("myFavBomList", JSON.stringify(chaptersArray));
}

function getChapterList() {
    return JSON.parse(localStorage.getItem("myFavBomList"));
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, chapter.length - 1);
    chaptersArray = chaptersArray.filter((item) => item !== chapter);
    setChapterList();
}




// It would be AMAZING to allow new entries through pressing the "Enter" key for heavy keyboard users like me. lol
// ^^^ Maybe a loop to check what the string result is? There may be a more efficient way.