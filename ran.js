const newDiv = document.createElement("div");
newDiv.textContent = "Hello World";
newDiv.classList.add("my-class");

const container = document.getElementById("container");
container.appendChild(newDiv);

container.addEventListener("click", (event) => {
  container.textContent = "you clicked me!" + event.target.id;
});