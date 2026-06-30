let sz=""
for (const elem of szineszTomb) {
    sz+=`
        <div class="text-center m-3 p-3 border border-dark border-2">
            <p style="font-size:30px">${elem.Nev}</p>
            <p><img class="img-fluid" src="kepek/${elem.kep}"></p>
            
        </div>

    `
    
}
document.getElementById("etelekBox").innerHTML=sz