const form = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const email = document.getElementById("email");
const contact = document.getElementById("contact");

const tableBody = document.getElementById("studentTableBody");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const studentCount = document.getElementById("studentCount");

const API_URL = "http://localhost:5000/api/students";
let students = [];
let editId = null;

loadStudents();

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nameValue = studentName.value.trim();
    const idValue = studentId.value.trim();
    const emailValue = email.value.trim();
    const contactValue = contact.value.trim();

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
        studentId: Number(idValue),
        email: emailValue,
        contact: contactValue
    };

    try {
        if (editId === null) {
            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });

            showMessage("Student added successfully!", "green");
        } else {
            await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });

            showMessage("Student updated successfully!", "green");
            editId = null;
            submitBtn.textContent = "Add Student";
        }

        form.reset();
        loadStudents();
    } catch (error) {
        console.error(error);
        showMessage("Unable to save student. Check backend connection.", "red");
    }
});

async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        students = await response.json();
        displayStudents();
    } catch (error) {
        console.error(error);
        showMessage("Unable to load students from backend.", "red");
    }
}

function displayStudents() {
    tableBody.innerHTML = "";

    students.forEach((student) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button class="edit-btn" data-id="${student._id}">Edit</button>
                <button class="delete-btn" data-id="${student._id}">Delete</button>
            </td>
        `;

        row.querySelector(".edit-btn").addEventListener("click", () => editStudent(student));
        row.querySelector(".delete-btn").addEventListener("click", () => deleteStudent(student._id));

        tableBody.appendChild(row);
    });

    studentCount.textContent = students.length;
}

function editStudent(student) {
    studentName.value = student.name;
    studentId.value = student.studentId;
    email.value = student.email;
    contact.value = student.contact;

    editId = student._id;
    submitBtn.textContent = "Update Student";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteStudent(id) {
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showMessage("Student deleted successfully!", "green");
        loadStudents();
    } catch (error) {
        console.error(error);
        showMessage("Unable to delete student. Check backend connection.", "red");
    }
}

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
}
