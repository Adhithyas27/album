document.addEventListener("DOMContentLoaded",function(){
    var animals = document.getElementsByClassName("select");
    var big = document.getElementById("big")
    Array.from(animals).forEach(anii =>
        anii.addEventListener("click",function(){
            var source = anii.getAttribute("src")
            big.setAttribute("src",source)

        })
    )
})