let students = 
JSON.parse(localStorage.getItem("students")) || [];
if(students.length === 0){
    students = [

        {
            id:"101",
            name:"Afrin",
            java:75, dbms:76, os:84, ds:83, se:67,
            total:385, percentage:"77.00", grade:"A"
        },
        {
            id:"102",
            name:"Anjum",
            java:80, dbms:79, os:85, ds:82, se:69,
            total:395, percentage:"79.00", grade:"A"
        },
        {
            id:"103",
            name:"Fathima",
            java:76, dbms:77, os:84, ds:84, se:84,
            total:405, percentage:"81.00", grade:"A"
        },
        {
            id:"104",
            name:"Sara",
            java:70,
            dbms:72, os:68, ds:75, se:71, 
            total:356, percentage:"71.20", grade:"B"
        },
        {
            id:"105",
            name:"Banu",
            java:74, dbms:73, os:76, ds:75, se:72,
            total:370, percentage:"74.00", grade:"B"
        },
        {
            id:"106",
            name:"Shashi",
            java:65, dbms:68, os:70, ds:69, se:67,
            total:389, percentage:"67.80",  grade:"B"
        },
        {
            id:"107",
            name:"Mohana",
            java:72, dbms:74, os:70, ds:71, se:72, 
            total:359, percentage:"71.80", grade:"B"
        },
        {
            id:"108",
            name:"Saba",
            java:60, dbms:62, os:65, ds:64, se:65,
            total:316, percentage:"63.20", grade:"B"
        },
        {
            id:"109",
            name:"Ayesha",
            java:88, dbms:90, os:85, ds:87, se:89, 
            total:439, percentage:"87.80", grade:"A"
        }
    ];
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}
let studentChart = null;
let topChart = null;
let editMode = false;
let editId = null;

const form = document.getElementById("studentForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    addStudent();

});
function calculateGrade(percentage) {

    if (percentage >= 90)
        return "A+";

    else if (percentage >= 75)
        return "A";

    else if (percentage >= 60)
        return "B";

    else if (percentage >= 40)
        return "C";

    else
        return "Fail";
}
function addStudent() {

    let id = document.getElementById("studentId").value;
    let name = document.getElementById("studentName").value;

    let java = Number(document.getElementById("javaMarks").value);
    let dbms = Number(document.getElementById("dbmsMarks").value);
    let os = Number(document.getElementById("osMarks").value);
    let ds = Number(document.getElementById("dsMarks").value);
    let se = Number(document.getElementById("seMarks").value);

    let total = java + dbms + os + ds + se;
    let percentage = (total / 500) * 100;
    let grade = calculateGrade(percentage);

    let student = {

        id,
        name,
        java,
        dbms,
        os,
        ds,
        se,

        total,
        percentage: percentage.toFixed(2),
        grade
    };

    students.push(student);
    localStorage.setItem(
        "students" , 
        JSON.stringify(students)
    );
    console.log(student);
    displayStudents();
    updateDashboard();
    updateTopStudents();
    updateTopStudentsChart();
    form.reset();
}
function displayStudents() {
    let tableBody =
        document.getElementById("studentTableBody");
    tableBody.innerHTML = "";
    if(students.length === 0){
        tableBody.innerHTML = `
        <tr>
           <td> colspan= "6">
             No Student Found
           </td>
        </tr>
        `;
        return;
    }
    students.forEach(student => {
        tableBody.innerHTML += `

        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.total}</td>
            <td>${student.percentage}%</td>
            <td>${student.grade}</td>
            <td>
                 <button onclick="viewPerformance('${student.id}')"> View </button>
                 <button onclick="editStudent('${student.id}')"> Edit </button>
                 <button onclick="deleteStudent('${student.id}')"> Delete </button>
            </td>
        </tr>
        `;
    });
}
function deleteStudent(id) {
    let confirmDelete =
        confirm("Delete this student?");
    if (!confirmDelete)
        return;
    students = students.filter(
        student => student.id !== id
    );
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
    displayStudents();
    updateDashboard();
    updateTopStudents();
    updateTopStudentsChart();
}
function updateDashboard() {
    let totalStudents =
        students.length;

    document.getElementById(
        "totalStudents"
    ).innerText = totalStudents;

    if(totalStudents === 0){
        document.getElementById(
            "classAverage"
        ).innerText = "0%";

        document.getElementById(
            "topScore"
        ).innerText = "0%";
        return;
    }

    let sum = 0;
    let highest = 0;

    students.forEach(student => {
        sum += Number(student.percentage);
        if(
            Number(student.percentage)
            > highest
        ){
            highest =
                Number(student.percentage);
        }
    });

    let average =
        sum / totalStudents;

    document.getElementById(
        "classAverage"
    ).innerText =
        average.toFixed(2) + "%";

    document.getElementById(
        "topScore"
    ).innerText =
        highest.toFixed(2) + "%";
}
displayStudents();
updateDashboard();
updateTopStudents();
updateTopStudentsChart();
const searchInput =
    document.getElementById("searchStudent");
searchInput.addEventListener(
    "keyup",
    searchStudent
);
function searchStudent() {
    let searchValue =
        searchInput.value.trim();

    let tableBody =
        document.getElementById(
            "studentTableBody"
        );

    tableBody.innerHTML = "";
    let filteredStudents =
        students.filter(student =>
            student.id.includes(searchValue)
        );
    if(filteredStudents.length === 0){
        tableBody.innerHTML = `
        <tr>
            <td colspan="6">
                No Student Found
            </td>
        </tr>
        `;
        return;
    }

    filteredStudents.forEach(student => {
        tableBody.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.total}</td>
            <td>${student.percentage}%</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="viewPerformance('${student.id}')"> View </button>
                <button onclick="editStudent('${student.id}')"> Edit </button>
                <button onclick="deleteStudent('${student.id}')"> Delete </button>
            </td>
        </tr>
        `;
    });
}
function updateTopStudents() {
    let container =
        document.getElementById(
            "topStudentsList"
        );

    container.innerHTML = "";

    let topStudents =
        [...students]
        .sort(
            (a,b) =>
            b.percentage - a.percentage
        )
       .slice(0,5);

    if(topStudents.length === 0){
        container.innerHTML =
        "<p>No Students Available</p>";
        return;
    }
    topStudents.forEach(
        (student,index) => {
        container.innerHTML += `
        <div class="top-student">
            <h4>
            #${index+1}
            ${student.name}
            </h4>

            <p>
            ${student.percentage}%
            </p>
        </div>
        `;
    });
}
function viewPerformance(id){
    let student =
        students.find(
            s => s.id === id
        );

    if(!student)
        return;
    let ctx =
        document
        .getElementById("studentChart")
        .getContext("2d");
    if(studentChart){
        studentChart.destroy();
    }
    studentChart =
    new Chart(ctx,{
        type:"bar",
        data:{
            labels:[
                "Java",
                "DBMS",
                "OS",
                "DS",
                "SE"
            ],
            datasets:[{
                label:
                student.name + " Marks",
                data:[
                    student.java,
                    student.dbms,
                    student.os,
                    student.ds,
                    student.se
                ]
            }]
        }
    });
}
function updateTopStudentsChart(){
    let topStudents =
        [...students]

        .sort(
            (a,b)=>
            b.percentage -
            a.percentage
        )

        .slice(0,5);
    let names =
        topStudents.map(
            s=>s.name
        );
    let percentages =
        topStudents.map(
            s=>Number(s.percentage)
        );
    let ctx =
    document
    .getElementById(
        "topStudentsChart"
    )
    .getContext("2d");
    if(topChart){
        topChart.destroy();
    }
    topChart =
    new Chart(ctx,{
        type:"bar",
        data:{
            labels:names,
            datasets:[{
                label:"Percentage",
                data:percentages,
                borderWidth:1
            }]
        }
    });
}
function editStudent(id){
    let student = students.find(
        s => s.id === id
    );

    if(!student) return;
    document.getElementById("studentId").value = student.id;
    document.getElementById("studentName").value = student.name;

    document.getElementById("javaMarks").value = student.java;
    document.getElementById("dbmsMarks").value = student.dbms;
    document.getElementById("osMarks").value = student.os;
    document.getElementById("dsMarks").value = student.ds;
    document.getElementById("seMarks").value = student.se;

    deleteStudent(id);
}
if(editMode){
    students = students.filter(
        student => student.id !== editId
    );
    editMode = false;
    editId = null;
}
function clearAllStudents(){

    let confirmClear = confirm(
        "Are you sure you want to delete all students?"
    );
    if(!confirmClear){
        return;
    }
    students = [];
    localStorage.removeItem("students");
    displayStudents();
    updateDashboard();
    updateTopStudents();
    updateTopStudentsChart();

    alert("All students deleted successfully!");
}
