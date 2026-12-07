function swapTheme() {
    let appDiv = document.getElementById('app');
    let swapButton = document.getElementById('swap');

    if (appDiv.className === 'day') {
        appDiv.className = 'night';
        swapButton.className = 'button_night';
    } else {
        appDiv.className = 'day';
        swapButton.className = 'button_day';
    }
}
