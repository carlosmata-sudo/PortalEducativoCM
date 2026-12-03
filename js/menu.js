$(document).ready(main);

var contador = 1;

function main(){
    $('.bt-menu').click(function(){
        // $('.menu-responsive').toggle();

        if(contador == 1){
            $('.menu-responsive').animate({
                left: '0'
            })
            contador = 0;
        } else {
            contador = 1;
            $('.menu-responsive').animate({
                left: '-100%'
            })
        }
    })
};