let sz=""
for (const elem of kajakTomb) {
    sz+=`
        <div class="text-center m-3 p-3 border border-dark border-2">
            <p style="font-size:30px">${elem.etelNev}</p>
            <p><img class="img-fluid" src="kepek/${elem.etelKep}"></p>
            
        </div>

    `
    
}
document.getElementById("etelekBox").innerHTML=sz