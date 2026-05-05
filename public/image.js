const changeBtn = document.getElementById("change");
const innerInput = document.getElementById('inner');
const inner2Input = document.getElementById('inner2');
const originalText = changeBtn.innerHTML;

changeBtn.addEventListener('click', () =>{
    
    

    if(changeBtn.style.background == "red"){
        changeBtn.style.background = "blue";
        inner2Input.textContent = originalText;
        innerInput.value = originalText;
        changeBtn.innerHTML = 'please wait...'
        changeBtn.enabled = false;
    }
    else{
        changeBtn.style.background = "red"
    }

});

