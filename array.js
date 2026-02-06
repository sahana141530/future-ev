//let cars=["tesla","bmw","audi","mercedes"];
//const days=["monday","tuesday","wednsday","thursday","friday","saturday","sunday"];
//console.log(cars[0]);
//console.log(cars[4]);
//let batterylevels=[90,80,60,40,20,30];
//for (let i=0;i<cars.length;i++){
  //  console.log(cars[i]);
//}


// document.addEventListener("DOMContentLoaded",function(){
//     let cars=["tesla","bmw","audi","mercedes"];
//     let list=document.getElementById("carlist");

//     if(list){
//         for (let i=0;i<cars.length;i++){
//             let li=document.createElement("li");
//             li.innerHTML=cars[i];
//             list.appendChild[li];
//         }
//     }

// });

let car={"name":"tesla","range":500,"price":3000};

    

// console.log(car.name);
// car.price=35000;
// console.log(car.price);

document.getElementById("carname").innerText=car.name;
document.getElementById("carrange").innerText="range: " + car.range + " km";
document.getElementById("carprice").innerText="price: $"+ car.price; 

// let car={
//     model:"nexon ev",
//     range:450,
//     battery:90,
//     fastcharging:true

// }

// function calculateremainingrange(car){
//     return(car.range*car.battery)/100;
// }
// let remaining=rangecalculateremainingrange(car);
// console.log("remaining range:"+remaining+" km");

let cars=[
        {"name":"tesla","range":500,"price":3000},
        {"name":"audi","range":800,"price":5000},
        {"name":"bmw","range":900,"price":7000},
        {"name":"mercedes","range":400,"price":8000}

]

document.addEventListener("DOMContentLoaded",function(){
    let cars=[
        {"name":"tesla","range":500,"price":3000},
        {"name":"audi","range":800,"price":5000},
        {"name":"bmw","range":900,"price":7000},
        {"name":"mercedes","range":400,"price":8000}

]
let container=document.getElementById("cars");

if(container){
    let carcards=cars.map(function(car){
        return `<div class="car-card">
        <h3>${car.name}</h3>
        <p>range: ${car.range}km</p>
        <p>price: $${car.price}</p>
        </div>`
    });
       document.getElementById("cars").innerHTML=carcards.join("");
}

});



//  let vehicles=["tesla","bmw","audi","mercedes"];
//  let labels=vehicles.map(function(vehicle){
//     return "car: " + vehicle;

//  });

//  console.log(labels);

//  let cars=[
//         {"name":"tesla","range":500,"price":3000},
//         {"name":"audi","range":800,"price":5000},
//         {"name":"bmw","range":900,"price":7000},
//         {"name":"mercedes","range":400,"price":8000}

// ]
 
// let models =[];
// for(let i=0;i<cars.length;i++){
//     models.push(cars[i].name);
// }

// console.log(models);

// let carmodels=cars.map(function(car){
//     return car.name;
// })

// console.log(carmodels);