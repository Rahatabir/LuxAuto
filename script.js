function scrollToCars(){
    document.getElementById("cars").scrollIntoView({behavior:"smooth"});
}

function openModal(title,price,desc){
    modal.style.display="block";
    modalTitle.innerText=title;
    modalPrice.innerText="Price: $"+price;
    modalDesc.innerText=desc;
}

function closeModal(){
    modal.style.display="none";
}

function filterCars(){
    let brand=document.getElementById("brandFilter").value;
    let price=document.getElementById("priceFilter").value;
    let cards=document.querySelectorAll(".car-card");

    cards.forEach(card=>{
        let carPrice=parseInt(card.dataset.price);
        let show=true;

        if(brand!="all" && !card.classList.contains(brand)) show=false;
        if(price!="all"){
            if(price=="200000" && carPrice>200000) show=false;
            if(price=="500000" && carPrice>500000) show=false;
            if(price=="1000000" && carPrice<500000) show=false;
        }
        card.style.display=show?"block":"none";
    });
}
