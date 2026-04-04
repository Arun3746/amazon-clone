const carousel = document.getElementById("carousel2");

function scrollLeft(){
carousel.scrollBy({
left:-300,
behavior:'smooth'
});
}

function scrollRight(){
carousel.scrollBy({
left:300,
behavior:'smooth'
});
}