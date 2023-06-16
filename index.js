document.querySelector('#push').onclick = function(){
    if(document.querySelector('#toblock input').value.length == 0){
        alert("NO WEBSITE ENTERED")
    }
    else{
        document.querySelector('#tounblock').innerHTML += `
            <div class="unblock">
                <span id="webname">
                    ${document.querySelector('#toblock input').value}
                </span>
                <button class="delete">UNBLOCK
                    <i class="far fa-trash-alt"></i>
                </button>
            </div>
        `;

        // block the website code

        var a = document.querySelector('#toblock input').value;
        alert(a +" is blocked")

        var current_web = document.querySelectorAll(".delete");
        for(var i=0; i<current_web.length; i++){
            current_web[i].onclick = function(){
                this.parentNode.remove();
                //ublock website code
            }
        }
 
    }
}