let form = document.querySelector(".form-control");
let lists = document.querySelectorAll(".list-group-item");
form.addEventListener("input", (e) => {
  e.preventDefault();
  let inputValue = e.target.value.toLowerCase();
  lists.forEach((list) => {
    let elList = list.textContent.toLowerCase();
    if (elList.indexOf(inputValue)) {
      list.classList.add("hide");
    } else {
      list.classList.remove("hide");
    }
  });
});