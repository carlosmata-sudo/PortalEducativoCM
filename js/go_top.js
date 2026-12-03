
function goTop(pxUp){
    window.addEventListener('scroll', () => {
        var scroll = document.documentElement.scrollTop;
        console.log(scroll);
        var botonArriba = document.getElementById('go-top-container');

        if(scroll > pxUp){
            botonArriba.style.right = 40 + "px";
        } else {
            botonArriba.style.right = -100 + "px";
        }
    })
}

goTop(184);


$(document).ready(function(){

    $('.go-top-function').click(function(){
        $('body, html').animate({
            scrollTop: '0px'
        });
    });
});