import { getWalkers, getCities } from "./database.js"

const walkers = getWalkers()
const cities = getCities()

document.addEventListener(
    "click",
    (clickEvt) => {
        const cityClickedOn = clickEvt.target
        const walkerCityId = cityClickedOn.dataset.walkercityId
        
        if (cityClickedOn.dataset.type === "city"){
            for (const walker of walkers){
                if (walker.cityId === parseInt(walkerCityId)){
                    window.alert(`This city is serviced by ${walker.name}`)
                    }
                }
        }
    }
)


export const CityList = () => {
    let citiesHTML = "<ol>"
    // start the ordered lists
    const cityNamesSeen = []
    // create an array to prevent duplicates
    for (const city of cities) {
        if (!cityNamesSeen.includes(city.name)) {
          // Should go through the list and !not add any that are duplicates, the any that are not, add the following (also giving meta data cityid):
            citiesHTML += `<li data-cityid="${city.id}" data-type= "city" data-walkercity-id="${city.walkercityId}"> ${city.name} </li>`
                                cityNamesSeen.push(city.name)
        }
    }

    citiesHTML += "</ol>"

    return citiesHTML
}


// Look into this ^









//         const cityTarget = clickEvt.target
//         const cityId = cityTarget.dataset.walkerCityId
//         if (cityTarget.dataset.type === "city"){
//         const walk = walkers.filter(w => w.cityId === cityId)
//         const names = walk.map(w => w.name).join(" and ")
//         window.alert(names);
//   }
// });

// export const C = () => {
//   let html = "<ol>";

//   for (const city of cities) {
//     html += `<li data-type="city" data-cityid="${city.id}">${city.name}</li>`;
//   }

//   html += "</ol>";
//   return html;
// }


//.  Check 18-27, Click Event is working -> Names are not importing and throwing off Cities






// document.addEventListener(
//     "click",
//     (clickEvt) => {
//         const clickTarget = clickEvt.target
//         const cityId = clickTarget.dataset.walkername

//         // Find the whole walker object basedon the cityId
//         const allCities = getWalkers()
//         for (const city of allCities) {
//             if (city.id === parseInt(cityId)) {
//                 window.alert(`${cityTarget.dataset.walkername} is servicing this city`)
//             }
//         }

//     }
// )
