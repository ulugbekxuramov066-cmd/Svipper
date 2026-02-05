let baza = [
    {
        id: 1,
        img: "./Ustoz.png",
        fullname: "Behruz Sotimboyev",
        city: "Tashkent",
        age: "21",
        address: "Tashkent Region, Keles",
        number: "+998 90 004 49 01"
    },
    {
        id: 2,
        img: "./Sardor_1.png",
        fullname: "Birinchi Sardor",
        city: "Tashkent",
        age: "18",
        address: "Tashkent tumani",
        number: "+998 99 638 23 83"
    },
    {
        id: 3,
        img: "./Sardor_2.png",
        fullname: "Ikkinchi Sardor",
        city: "Tashkent",
        age: "16",
        address: "Tashkent tumani",
        number: "+998 93 467 31 17"
    },
    {
        id: 4,
        img: "./Aziz.png",
        fullname: "Aziz",
        city: "Tashkent",
        age: "16",
        address: "Tashkent Region",
        number: "+998 97 543 38 88"
    },

    {
        id: 5,
        img: "./Man.png",
        fullname: "X Ulugbek",
        city: "Toshkent",
        age: "17",
        address: "Qibray tumani",
        number: "+998 99 466 05 28"
    },
    {
        id: 6,
        img: "./Ali.png",
        fullname: "Muhammadali",
        city: "Toshkent",
        age: "15",
        address: "TTZ tumani",
        number: "+998 95 473 32 28"
    },

    {
        id: 7,
        img: "./Humoyun.png",
        fullname: "R  Humoyun",
        city: "Toshkent",
        age: "15",
        address: "Chirchiq tumani",
        number: "+998 88 364 55 44"
    },
]
let swiper_wrapper = document.querySelector('.swiper-wrapper');
baza.forEach((user) => {
    let swiper_slide = document.createElement('div');
    swiper_slide.className =
        "swiper-slide flex flex-col items-center justify-center gap-3 bg-blue-500 text-white p-4";
    swiper_slide.innerHTML = `
        <img class="w-[80%] h-[50%] rounded-full object-cover" src="${user.img}" alt="">
        <h2 class="text-lg font-bold">${user.fullname}</h2>
        <p class="text-sm">${user.address}</p>
         <p>Tel: ${user.number}</p>
        <p>${user.city}</p>
        <p>Age: ${user.age}</p>
       
    `;
    swiper_wrapper.appendChild(swiper_slide);
});
new Swiper(".mySwiper", {
    effect: "cards",
    grabCursor: true,
});
