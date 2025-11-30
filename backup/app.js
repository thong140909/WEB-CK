let nextButton = document.getElementById('next');
let prevButton = document.getElementById("prev");
let backButton = document.getElementById("back");
let seeMoreButtons = document.querySelectorAll('.see_more');
let carousel = document.querySelector('.container');
let listHTML = document.querySelector('.container .list');

nextButton.onclick = function(){
    showSlider('next');
}
prevButton.onclick = function(){
    showSlider('prev');
}

const showSlider = (type) => {
    let items = document.querySelectorAll('.container .list .item');
    if(type === 'next'){
        listHTML.appendChild(items[0]);
        carousel.classList.add('next');
    }else{
        let positionLast = items.length -1;
        listHTML.prepend(items[positionLast]);
    }
}