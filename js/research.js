document.querySelectorAll("td").forEach(function(cell){
    cell.addEventListener("mouseenter",function(){
        let row = this.parentElement;
        row.style.backgroundColor = "rgba(232, 174, 0, 0.2)";
    });

    cell.addEventListener("mouseleave", function(){
        let row = this.parentElement;
        row.style.backgroundColor = "white";
    });
})