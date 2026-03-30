let sel = document.querySelector("select");
let head = document.querySelector("h3");
sel.addEventListener('change', function(dets)  {
    head.textContent= dets.currentTarget.value + " device selected";  
    });