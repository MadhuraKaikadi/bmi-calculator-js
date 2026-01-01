// Forms can be submitted using GET or POST methods. The submitted data is sent to the server.

// In GET method, form data is appended to the URL.
// In POST method, form data is sent in the request body, not visible in the URL.

// GET method has a limited data size (around 2048 characters).
// POST method does not have a practical data size limit.

// In GET method, sensitive data is visible in the URL, so it is less secure.
// In POST method, sensitive data is not shown in the URL, so it is more secure.

// GET requests can be bookmarked.
// POST requests cannot be bookmarked.
const form = document.querySelector("form");
//this usecase will give you empty values for height and weight because the event listener is added before the form is submitted and the values are fetched only once when the script runs initially.
 //const height = parseInt(document.querySelector("#height").value);
form.addEventListener("submit",(e)=>{
    e.preventDefault();//to prevent default behaviour of form submit..preventDefault() stops the browser from doing its default action for that event.
   // This logic is executed after form submission to calculate the input values.

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const result = document.querySelector("#results");
    
    if(height === "" || isNaN(height) || height <= 0){
        result.innerHTML = "Please provide a valid height!";
        return;
    }   
    else if(weight === "" || isNaN(weight) || weight <= 0){
        result.innerHTML = "Please provide a valid weight!";
        return;
    }
    else{
        const BMI= (weight/((height*height)/10000)).toFixed(2)
        //show the result
        result.innerHTML = `<span>${BMI}</span>`
        if (BMI<18.6) result.innerHTML = `Under Weight ${BMI}`
        else if (18.6 <= BMI && BMI<=24.9) result.innerHTML = `Normal Range ${BMI}`
        else result.innerHTML = `Overweight ${BMI}`
    }

})


