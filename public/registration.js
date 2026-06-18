
document.getElementById('registrationform').addEventListener('submit', async function(e){
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phonenumber = document.getElementById('phonenumber').value;
    const email = document.getElementById('email').value;
    const registrationnumber = document.getElementById('registrationnumber').value;

    // const emailValidation =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name == "" || phonenumber == "" || email == "" || registrationnumber == ""){
      alert('please fill all the fields')

        return;
    }

    try{
        const response = await fetch('/registration',{
            method:'POST',
            headers:{
            'content-type':'application/json',    

            },
            body:JSON.stringify({
             name: name,
             phonenumber: phonenumber,       
             email: email,   
             registrationnumber: registrationnumber   

            })
        });

        const result = await response.json();
        if(response.ok){
        // alert('registration successfull')
        alert(result.message);

        }else{ 
            alert(result.error);
        } 

    }catch(error){
        // alert('unexpected error has occurred')
        alert(result.error);
    }
    
});