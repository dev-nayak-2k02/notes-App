let createBtn = document.querySelector(".create-btn");
let noteContainer = document.querySelector(".notes-container");
let inp = document.querySelector('p');

//creation of a new textBox
function textBoxCreator() {
  let note = document.createElement("div");
  note.classList.add("note");

  let para = document.createElement("p");
  para.setAttribute("contenteditable", "true");
  para.setAttribute("spellcheck", "false");

  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");

  deleteBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
            width="25" height="25"
            viewBox="0 0 24 24"
            fill="currentColor">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12ZM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4Z"/>
            <path d="M20 9h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2z"/>
        </svg>
    `;

  deleteBtn.addEventListener("click", () => {
    console.log(localStorage.getItem('notes'))
    note.remove();
    updateStorage();
  });

  note.appendChild(para);
  note.appendChild(deleteBtn);
  noteContainer.appendChild(note);
}

console.log(localStorage.getItem('notes'))

//.notes-container
noteContainer.addEventListener('input', (element)=>{
    if (element.target.matches("[contenteditable='true']")) {
        console.log(element.target.innerText);
    }
})

//click button to get new textaArea
createBtn.addEventListener("click", (event) => {
    textBoxCreator();
});

//function to retrive and store data in localStorage
function updateStorage(){
    localStorage.setItem('notes', noteContainer.innerHTML)
}