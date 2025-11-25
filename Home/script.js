const date = document.getElementById('date');
const today = new Date();
const options = {
    year: "numeric", 
    month: "long", 
    day: "numeric"
};
date.textContent = today.toLocaleDateString("en-US", options);
// console.log(today.toLocaleDateString("en-US", options));



const date2 = document.querySelectorAll('.date2');
const d2 = new Date();
const options2 = {
    month: "short", 
    day: "numeric"
};

date2.forEach(dateElement => {
    dateElement.textContent = d2.toLocaleDateString("en-US", options2);
}); 

