const API = "http://127.0.0.1:5600/api";



function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, password })
  })
    .then(res => res.json())
    .then(() => {
      alert("Registration successful ✅");
      window.location.href = "login.html";
    })
    .catch(err => console.log(err));
}


function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

 fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "dashboard.html";
      } else {
        alert(data.msg);
      }
    })
    .catch(err => {
      console.log(err);
      alert("Backend not connected");
    });
}


function logout() {
  fetch(`${API}/auth/logout`, {
    method: "POST"
  })
    .then(() => {
      localStorage.removeItem("user");
      window.location.href = "index.html";
    })
    .catch(err => console.log(err));
}

function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;

  fetch(`${API}/books/addBook`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, author })
  })
    .then(res => res.json())
    .then(() => {
      alert("Book Added");
      loadBooks();
    })
    .catch(err => console.log(err));
}

function loadBooks() {
  fetch(`${API}/books/loadBooks`)
    .then(res => res.json())
    .then(data => {
      let html = "";

      data.forEach(book => {
        html += `
          <div style="border:1px solid #ccc; margin:10px; padding:10px;">
            
            <b>${book.title}</b> - ${book.author} <br>

            ${
              book.issued
                ? `<span style="color:red;">Issued by ${book.issuedBy}</span><br>
                   <button onclick="returnBook('${book._id}')">Return</button>`
                : `<button onclick="issueBook('${book._id}')">Issue</button>`
            }

            <button onclick="deleteBook('${book._id}')">Delete</button>

          </div>
        `;
      });

      document.getElementById("books").innerHTML = html;
    })
    .catch(err => console.log(err));
}


function deleteBook(id) {
  fetch(`${API}/books/deleteBook/${id}`, {
    method: "DELETE"
  })
    .then(() => {
      alert("Book Deleted");
      loadBooks();
    })
    .catch(err => console.log(err));
}


window.onload = function () {
  if (document.getElementById("books")) {
    loadBooks();
  }
};
function issueBook(id) {
  const user = prompt("Enter your name:");

  fetch(`${API}/books/issue/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ issuedBy: user })
  })
    .then(res => res.json())
    .then(() => loadBooks());
}

function returnBook(id) {
  fetch(`${API}/books/return/${id}`, {
    method: "PUT"
  })
    .then(() => loadBooks());
}