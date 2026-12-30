const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${name}</strong><br>
        Email: ${email}<br>
        Course: ${course}
        <br>
        <button onclick="this.parentElement.remove()">Delete</button>
    `;

    studentList.appendChild(li);

    studentForm.reset();

});