function handleKeyDown(event) {
    const pressedKey = event.key;
    const keys = document.querySelectorAll('.key');

    
    keys.forEach(key => {
        if (key.classList.contains('space') && pressedKey === ' ') {
            key.classList.add('active');
        } 
        else if (key.innerText.toLowerCase() === pressedKey.toLowerCase()) {
            key.classList.add('active');
        }
    });
}

function handleKeyUp(event) {
    const releasedKey = event.key;
    const keys = document.querySelectorAll('.key');

    keys.forEach(key => {

        if (key.classList.contains('space') && releasedKey === ' ') {
            key.classList.remove('active');
        } 
        else if (key.innerText.toLowerCase() === releasedKey.toLowerCase()) {
            key.classList.remove('active');
        }
    });
}

window.addEventListener('keydown', handleKeyDown);
window.addEventListener('keyup', handleKeyUp);