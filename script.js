
if(localStorage.getItem("loggedUserEmail")){
    showTaskPage();
}


function isValidEmail(email){
    
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function registerUser(){
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if(!name || !email || !password){
        alert("All Fields Required");
        return;
    }

    if(!isValidEmail(email)){
        alert("Enter a valid email address!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if(users.some(u => u.email === email)){
        alert("User already registered. Please login!");
        return;
    }

    users.push({name, email, password});
    localStorage.setItem("users", JSON.stringify(users));

   
    alert("Registered Successfully! Now Login.");
}

function loginUser(){
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if(!isValidEmail(email)){
        alert("Enter a valid email address!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email);

    if(!user){
        alert("No user found. Please register first!");
        return;
    }

    if(user.password === password){
        localStorage.setItem("loggedUserName", user.name);
        localStorage.setItem("loggedUserEmail", user.email);

       
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";

        showTaskPage();
    } else {
        alert("Wrong Credentials!");
    }
}

function showTaskPage(){
    document.getElementById("authPage").style.display = "none";
    document.getElementById("taskPage").style.display = "block";
    document.getElementById("userName").innerText = localStorage.getItem("loggedUserName");
    loadTasks();
}

function logoutUser(){
    localStorage.removeItem("loggedUserName");
    localStorage.removeItem("loggedUserEmail");
    location.reload();
}



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

function getUserTasks(){
    let email = localStorage.getItem("loggedUserEmail");
    return tasks.filter(t => t.userEmail === email);
}

function saveTasksToStorage(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function openTaskForm(){
    document.getElementById("taskForm").style.display = "block";
}

function closeTaskForm(){
    document.getElementById("taskForm").style.display = "none";
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    editIndex = null;
}

function saveTask(){
    let title = document.getElementById("taskTitle").value.trim();
    let desc = document.getElementById("taskDesc").value.trim();
    let email = localStorage.getItem("loggedUserEmail");

    if(!title){ alert("Title required!"); return; }

    if(editIndex === null){
        tasks.push({ title, desc, status: "pending", userEmail: email });
    } else {
        let userTasks = getUserTasks();
        let globalIndex = tasks.findIndex(t => t === userTasks[editIndex]);
        tasks[globalIndex].title = title;
        tasks[globalIndex].desc = desc;
    }

    saveTasksToStorage();
    closeTaskForm();
    loadTasks();
}

function loadTasks(){
    document.getElementById("pendingList").innerHTML = "";
    document.getElementById("completedList").innerHTML = "";

    let userTasks = getUserTasks();

    userTasks.forEach(function(task, i){
        let list = task.status === "pending" ? "pendingList" : "completedList";

        document.getElementById(list).innerHTML +=
        `<li>
            <b>#${i+1}</b> - ${task.title}<br>${task.desc}
            <div class="taskBtns">
                <button class="edit" onclick="editTask(${i})">Edit</button>
                ${task.status === "pending" ? `<button class="done" onclick="markDone(${i})">Done</button>` : ""}
                <button class="delete" onclick="deleteTask(${i})">Delete</button>
            </div>
        </li>`;
    });
}

function markDone(i){
    let userTasks = getUserTasks();
    let globalIndex = tasks.findIndex(t => t === userTasks[i]);
    tasks[globalIndex].status = "completed";
    saveTasksToStorage();
    loadTasks();
}

function deleteTask(i){
    let userTasks = getUserTasks();
    let globalIndex = tasks.findIndex(t => t === userTasks[i]);
    tasks.splice(globalIndex, 1);
    saveTasksToStorage();
    loadTasks();
}

function editTask(i){
    let userTasks = getUserTasks();
    editIndex = i;
    document.getElementById("taskTitle").value = userTasks[i].title;
    document.getElementById("taskDesc").value = userTasks[i].desc;
    openTaskForm();
}
