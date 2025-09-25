const scriptUrl = "https://script.google.com/macros/s/AKfycbwZDMXnesQI9KpUCZR0aPsFmZ17hefoS58MMM1hP0zYb8uYLvYfNh7biwEoJh7uK67V/exec"
let form = document.getElementById("formContact");
form.addEventListener("submit",(e)=>{
    e.preventDefault()

    fetch(scriptUrl,{
        method:"POST",
        body:new FormData(form),
    }).catch((error) => console.error("error!", error.message))
})