const registrationForm = document.getElementById('registrationform');
const loadingOverlay = document.getElementById('loading-overlay');
registrationForm.addEventListener("submit",async (event) =>{
    event.preventDefault();

    const username = document.getElementById('name').value.trim();
    const phonenumber = document.getElementById('phonenumber').value.trim();
    const email = document.getElementById('email').value.trim();
    const regNumber = document.getElementById('registrationnumber').value.trim();
       


    const emailValidation =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(username == "" || phonenumber == "" || email == "" || regNumber == ""){
        document.getElementById('formerror').style.display = 'block';
        document.getElementById('formerror').textContent = 'please fill all the empty fields';

        return;
    }
    if(!emailValidation.test(email)){
        document.getElementById('formerror').textContent = 'please input a valid email address';

        return;
    }
    document.getElementById('formerror').style.display = 'none';
    // alert('looks good')

    showLoadingSpinner();



});



function showLoadingSpinner(){
     loadingOverlay.classList.add('active');
     
     
    }