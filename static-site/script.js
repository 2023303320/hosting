// Student CRUD operations using localStorage
let students = JSON.parse(localStorage.getItem('students')) || [];

function renderStudents() {
    const tbody = document.getElementById('student-list');
    tbody.innerHTML = '';
    students.forEach((student, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.className}</td>
            <td>
                <button onclick="editStudent(${idx})">Edit</button>
                <button onclick="deleteStudent(${idx})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function addOrUpdateStudent(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const className = document.getElementById('className').value;
    const idx = document.getElementById('student-idx').value;
    if (idx === '') {
        students.push({ name, age, className });
    } else {
        students[idx] = { name, age, className };
    }
    localStorage.setItem('students', JSON.stringify(students));
    renderStudents();
    document.getElementById('student-form').reset();
    document.getElementById('student-idx').value = '';
    document.getElementById('submit-btn').textContent = 'Add Student';
}

function editStudent(idx) {
    const student = students[idx];
    document.getElementById('name').value = student.name;
    document.getElementById('age').value = student.age;
    document.getElementById('className').value = student.className;
    document.getElementById('student-idx').value = idx;
    document.getElementById('submit-btn').textContent = 'Update Student';
}

function deleteStudent(idx) {
    if (confirm('Are you sure you want to delete this student?')) {
        students.splice(idx, 1);
        localStorage.setItem('students', JSON.stringify(students));
        renderStudents();
    }
}

document.getElementById('student-form').addEventListener('submit', addOrUpdateStudent);
window.onload = renderStudents;
