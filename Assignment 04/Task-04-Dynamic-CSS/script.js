let lastEnteredColor = '';
function changeColor() {
    let colorInput = document.getElementById('colorbox').value.trim();
    let textDiv = document.getElementById('text-container');

    if (colorInput === '') return;
    lastEnteredColor = colorInput;
    textDiv.style.color = colorInput;
}

function changeFontSize(value) {
    let textDiv = document.getElementById('text-container');

    textDiv.style.fontSize = value + 'px';

    document.getElementById('fontsize-display').textContent = value;
}

function toggleStyle(styleType) {
    let textDiv = document.getElementById('text-container');
    let button  = document.getElementById(styleType);

    if (styleType === 'underline') {
        if (textDiv.style.textDecoration === 'underline') {
            textDiv.style.textDecoration = 'none';
            button.classList.remove('active');
        } else {
            textDiv.style.textDecoration = 'underline';
            button.classList.add('active');
        }
    }

    if (styleType === 'italic') {
        if (textDiv.style.fontStyle === 'italic') {
            textDiv.style.fontStyle = 'normal';
            button.classList.remove('active');
        } else {
            textDiv.style.fontStyle = 'italic';
            button.classList.add('active');
        }
    }

    if (styleType === 'bold') {
        if (textDiv.style.fontWeight === 'bold') {
            textDiv.style.fontWeight = 'normal';
            button.classList.remove('active');
        } else {
            textDiv.style.fontWeight = 'bold';
            button.classList.add('active');
        }
    }
}

function changeFontFamily(value) {
    let textDiv = document.getElementById('text-container');
    textDiv.style.fontFamily = value;
}

function getStyle() {
    let textDiv    = document.getElementById('text-container');
    let outputPara = document.getElementById('css-props');

    // Read current inline styles
    let fontSize       = textDiv.style.fontSize       || '55px';
    let textDecoration = textDiv.style.textDecoration || 'none';
    let fontStyle      = textDiv.style.fontStyle      || 'normal';
    let fontWeight     = textDiv.style.fontWeight     || 'normal';
    let fontFamily     = textDiv.style.fontFamily     || 'Arial';

    let color = lastEnteredColor !== '' ? lastEnteredColor : (textDiv.style.color || 'black');
    let output =
        'color: '           + color          + ';\n' +
        'font-size: '       + fontSize       + ';\n' +
        'text-decoration: ' + textDecoration + ';\n' +
        'font-style: '      + fontStyle      + ';\n' +
        'font-weight: '     + fontWeight     + ';\n' +
        'font-family: '     + fontFamily     + ';';

    outputPara.textContent = output;
}
