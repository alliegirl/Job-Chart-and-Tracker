
let students = [];
let usedStudents = [];

function saveStudents() {
    const input = document.getElementById("student-list").value;
    students = input.split("\n").map(s => s.trim()).filter(s => s);
    localStorage.setItem("students", JSON.stringify(students));
    usedStudents = [];
    alert("Student list saved!");
}

function assignJobs() {
    if (students.length < 6) {
        alert("Please enter at least 6 students.");
        return;
    }

    let available = students.filter(s => !usedStudents.includes(s));
    if (available.length < 6) {
        usedStudents = [];
        available = [...students];
    }

    available = shuffle(available);

    const [lineLeader, ...rest] = available;
    const cartMonitors = rest.slice(0, 2);
    const tableCleaners = rest.slice(2, 5);

    document.getElementById("line-leader").textContent = lineLeader;
    document.getElementById("cart-monitors").innerHTML = cartMonitors.map(name => `<li>${name}</li>`).join("");
    document.getElementById("table-cleaners").innerHTML = tableCleaners.map(name => `<li>${name}</li>`).join("");

    usedStudents.push(lineLeader, ...cartMonitors, ...tableCleaners);
    localStorage.setItem("usedStudents", JSON.stringify(usedStudents));
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

window.onload = () => {
    const saved = localStorage.getItem("students");
    const used = localStorage.getItem("usedStudents");
    if (saved) {
        students = JSON.parse(saved);
        document.getElementById("student-list").value = students.join("\n");
    }
    if (used) {
        usedStudents = JSON.parse(used);
    }
};
