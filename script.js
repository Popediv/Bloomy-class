

console.log("Hello");

const titleElement = document.querySelector('#title');
titleElement.textContent = "Welcome to My Practice Page";

// const titleElement = document.getElementById('title')
// titleElement.textContent = "Hello World"

const mainContainer = document.createElement('main');
mainContainer.id = 'main-container';

mainContainer.style.backgroundColor = 'red';
mainContainer.style.padding = '20px';
mainContainer.style.height = '20rem';
mainContainer.style.boxSizing = 'border-box';

document.body.appendChild(mainContainer); 

const activebtn = document.createElement('button');
activebtn.id = 'active-btn';
activebtn.innerHTML = '<p> click me </p>'
activebtn.style.marginTop = '10px';
activebtn.style.backgroundColor = 'blue';
activebtn.style.borderRadius = '5px'
activebtn.style.color = 'white' 

document.body.appendChild(activebtn);

activebtn.addEventListener('click', () => { 
    alert('Button was clicked!');
});

activebtn.addEventListener('keypress', (event) => {
    alert('Button was clicked using keyboard!');
}   );


const form=document.querySelector('#signupform');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = form.elements['username'].value;
    const password = form.elements.password.value;
    alert(`Username: ${username}, Password: ${password}`);

    if(username === "" || password === "") {
        alert('Please fill in all fields');

    } else {
        if (password === '12345') {
            alert('Login successful');
        } else {
            alert('Login failed');
        }
        alert('Form submitted successfully');
    }

});

const querydatabase = new Promise((resolve, reject) => {
    const success = true;   
});

const fetchdata = async () => {
    try {
        const response = await fetch('https://dragonball-api.com/api/characters');
        console.log(response);
        if (response.ok) {
            throw new Error('Network response was not ok'); 
        }
        const data = await response.json();
        console.log(data.items);

       const myArray = data.items;
       myArray.map((item) => {  
            console.log(item.name);
            const myHeading = document.createElement('h1');
            myHeading.textContent = item.name;
            document.body.appendChild(myHeading);
       });

    } catch (error) {
       if (error instanceof Error) {
        console.error('Fetch error:', error.message);
       }    
    }
};  