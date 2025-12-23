let NerArr = []

function Todo_Array(event) {
    event.preventDefault();

    const todoInput = document.querySelector('.Todo_Array').value;

    NerArr.push(todoInput);
    console.log(NerArr);

    document.querySelector('.Todo_Array').value = '';

    const listContainer = document.querySelector('.result');

    listContainer.innerHTML = '';
     
    for (let i = 0; i < NerArr.length; i++) {
        listContainer.innerHTML += `<li>${NerArr[i]}</li>`;
    }
}