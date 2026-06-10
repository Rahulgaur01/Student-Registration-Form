const form = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const email = document.getElementById("email");
const contact = document.getElementById("contact");

const tableBody = document.getElementById("studentTableBody");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const studentCount = document.getElementById("studentCount");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

displayStudents();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameValue = studentName.value.trim();
    const idValue = studentId.value.trim();
    const emailValue = email.value.trim();
    const contactValue = contact.value.trim();

    // Validation

    const nameRegex = /^[A-Za-z\s]+$/;
    const idRegex = /^[0-9]+$/;
    const contactRegex = /^[0-9]{10,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        nameValue === "" ||
        idValue === "" ||
        emailValue === "" ||
        contactValue === ""
    ) {
        showMessage("All fields are required!", "red");
        return;
    }

    if (!nameRegex.test(nameValue)) {
        showMessage("Name should contain only alphabets.", "red");
        return;
    }

    if (!idRegex.test(idValue)) {
        showMessage("Student ID must contain only numbers.", "red");
        return;
    }

    if (!contactRegex.test(contactValue)) {
        showMessage("Contact number must be at least 10 digits.", "red");
        return;
    }

    if (!emailRegex.test(emailValue)) {
        showMessage("Enter a valid email address.", "red");
        return;
    }

    const student = {
        name: nameValue,
        id: idValue,
        email: emailValue,
        contact: contactValue
    };

    if (editIndex === null) {

        students.push(student);

        showMessage(
            "Student added successfully!",
            "green"
        );

    } else {

        students[editIndex] = student;

        showMessage(
            "Student updated successfully!",
            "green"
        );

        editIndex = null;

        submitBtn.textContent = "Add Student";
    }

    saveToLocalStorage();

    displayStudents();

    form.reset();
});

function displayStudents() {

    tableBody.innerHTML = "";

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button class="edit-btn"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    studentCount.textContent = students.length;
}

function editStudent(index) {

    const student = students[index];

    studentName.value = student.name;
    studentId.value = student.id;
    email.value = student.email;
    contact.value = student.contact;

    editIndex = index;

    submitBtn.textContent = "Update Student";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveToLocalStorage();

        displayStudents();

        showMessage(
            "Student deleted successfully!",
            "green"
        );
    }
}

function saveToLocalStorage() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function showMessage(text, color) {

    message.textContent = text;

    message.style.color = color;

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
}