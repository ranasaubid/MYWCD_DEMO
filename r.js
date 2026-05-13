const bootcamp = "javascript Fundamentals";
const topics = ["variables", "functions", "async"];
console.log(`welcome  to ${bootcamp}`);
 console.log("topics:", topics.join(", ") );
 console.log("node version :", process.version);
 function addition(a, b) {
    console.log("the sum is:", a + b);
    }
    result = addition(5, 10);
    
    let greeting = name => `hello, ${name}`;

    greeting("Rana");

for
(let i = 26; i <= 55; i+= 2){
    console.log(i);}

for (let i = 1; i <= 12; i++) {
    console.log(`16 x ${i} = ${16 * i}`);
}

const newDiv = document.createElement("div");
newDiv.textContent = "Hello World";
newDiv.classList.add("my-class");
const container = document.getElementById("container");

container.appendChild(newDiv);
container.addEventListener("click", (event) => {
  container.textContent = "you clicked me!" + event.target.textContent;
});