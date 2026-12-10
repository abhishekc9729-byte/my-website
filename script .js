
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

function saveData() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function displayStudents(data = students) {
    list.innerHTML = "";

    data.forEach((student) => {
        let index = students.indexOf(student);

        let row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.email,
            student.course,
            student.marks
        ].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let action = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editStudent(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteStudent(index);

        action.append(editBtn, deleteBtn);
        row.appendChild(action);
        list.appendChild(row);
    });

    document.getElementById("total").textContent =
        students.length;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value.trim();
    let marks = Number(document.getElementById("marks").value);

    let editIndex = document.getElementById("editIndex").value;

    if (!name || !roll || !email || !course ||
        marks < 0 || marks > 100) {
        alert("Please enter valid student details!");
        return;
    }

    let duplicate = students.some((student, i) =>
        student.roll === roll && i !== Number(editIndex)
    );

    if (duplicate) {
        alert("This Roll Number already exists!");
        return;
    }

    let student = { name, roll, email, course, marks };

    if (editIndex === "") {
        students.push(student);
        alert("Student Added Successfully!");
    } else {
        students[Number(editIndex)] = student;
        alert("Student Updated Successfully!");
    }

    saveData();
    form.reset();
    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent =
        "Add New Student";
    document.getElementById("submitBtn").textContent =
        "Add Student";

    displayStudents();
});

function editStudent(index) {
    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("marks").value = student.marks;

    document.getElementById("editIndex").value = index;
    document.getElementById("formTitle").textContent =
        "Edit Student Details";
    document.getElementById("submitBtn").textContent =
        "Update Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveData();
        displayStudents();
        alert("Student Deleted Successfully!");
    }
}

document.getElementById("search").addEventListener(
    "input", function() {
        let value = this.value.toLowerCase();

        let filtered = students.filter(student =>
            student.name.toLowerCase().includes(value) ||
            student.roll.toLowerCase().includes(value) ||
            student.course.toLowerCase().includes(value)
        );

        displayStudents(filtered);
    }
);

displayStudents();
