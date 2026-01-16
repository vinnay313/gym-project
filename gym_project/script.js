// Get form element
const joinForm = document.getElementById('joinForm');

// Listen for submit
joinForm.addEventListener('submit', function(e){
    e.preventDefault(); // prevent default form submission

    // Get input values
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const plan = document.getElementById('plan').value;

    // Basic validation
    if(!name || !phone || !email || !plan){
        alert("Please fill all fields");
        return;
    }

    // Create user object
    const userData = {
        name: name,
        phone: phone,
        email: email,
        plan: plan,
        date: new Date().toLocaleString()
    };

    // Save to localStorage
    let users = JSON.parse(localStorage.getItem('gymUsers')) || [];
    users.push(userData);
    localStorage.setItem('gymUsers', JSON.stringify(users));

    // Redirect to thank you page
    window.location.href = "thankyou.html";
});
