function createDiv(width, height, text) {
    let newDiv = document.createElement('div');
    newDiv.style.width  = width  + 'px';
    newDiv.style.height = height + 'px';

    newDiv.textContent = text;

    newDiv.className = 'created-div';

    let container = document.getElementById('container');
    container.appendChild(newDiv);
}
function handleCreate() {
    let width  = document.getElementById('input-width').value;
    let height = document.getElementById('input-height').value;
    let text   = document.getElementById('input-text').value;

    if (!width)  width  = 150;
    if (!height) height = 80;
    if (!text)   text   = 'New Div';

    createDiv(width, height, text);
}
