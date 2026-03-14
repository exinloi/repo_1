let button = document.getElementById("searchBtn");
let input = document.querySelector(".search-box");

function search(){

    let keyword = input.value;

    let url = "https://www.google.com/search?q=" + keyword;

    window.location.href = url;

}

button.addEventListener("click", search);

input.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        search();
    }

});