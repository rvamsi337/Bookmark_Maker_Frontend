// Example Valid URLs: https://learning.ccbp.in/, https://www.google.com/

let submitBtnEle = document.getElementById("submitBtn");
let siteNameInputEle = document.getElementById("siteNameInput");
let siteUrlInputEle = document.getElementById("siteUrlInput");
let bookmarksListEle = document.getElementById("bookmarksList");
let siteNameErrMsgEle = document.getElementById("siteNameErrMsg");
let siteUrlErrMsgEle = document.getElementById("siteUrlErrMsg");
let bookmarkFormEle = document.getElementById("bookmarkForm");


function addBookmark() {
    let siteNameInputValue = siteNameInputEle.value;
    let siteUrlInputValue = siteUrlInputEle.value;
    if (siteNameInputValue !== "" && siteUrlInputValue !== "") {
        bookmarksListEle.textContent = "";

        let bookmarkName = document.createElement("li");
        bookmarkName.textContent = siteNameInputValue;
        bookmarksListEle.appendChild(bookmarkName);

        let bookmarkUrl = document.createElement("a");
        bookmarkUrl.href = siteUrlInputValue;
        bookmarkUrl.textContent = siteUrlInputValue;
        bookmarkUrl.target = "_blank";
        bookmarksListEle.appendChild(bookmarkUrl);
        bookmarkName.textContent = "";
        bookmarkUrl.textContent = "";
    }
}

bookmarkFormEle.addEventListener("submit", function(event) {
    event.preventDefault();
    siteNameInputEle.value ? (siteNameErrMsgEle.textContent = "") : (siteNameErrMsgEle.textContent = "Required*");
    siteUrlInputEle.value ? (siteUrlErrMsgEle.textContent = "") : (siteUrlErrMsgEle.textContent = "Required*");
    addBookmark(event);


});
submitBtnEle.addEventListener('click', addBookmark);
siteNameInputEle.addEventListener("change", function(event) {
    if (siteNameInputEle.value === "") {
        siteNameErrMsgEle.textContent = "Required*";
    }
});
siteUrlInputEle.addEventListener("change", function(event) {
    if (siteUrlInputEle.value === "") {
        siteUrlErrMsgEle.textContent = "Required*";
    }
});