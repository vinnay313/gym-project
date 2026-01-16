let users = JSON.parse(localStorage.getItem("gymUsers")) || [];
let table = document.getElementById("userTable");

function loadUsers(){
    table.innerHTML = "";

    if(users.length === 0){
        table.innerHTML = `
            <tr>
                <td colspan="6">No Records Found</td>
            </tr>
        `;
        return;
    }

    users.forEach((user, index) => {
        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
                <td>${user.plan}</td>
                <td>${user.date}</td>
                <td>
                    <button class="delete-btn" onclick="deleteUser(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteUser(index){
    users.splice(index,1);
    localStorage.setItem("gymUsers", JSON.stringify(users));
    loadUsers();
}

function clearAll(){
    if(confirm("Are you sure you want to delete all records?")){
        localStorage.removeItem("gymUsers");
        users = [];
        loadUsers();
    }
}

loadUsers();
