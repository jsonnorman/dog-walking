// import { getWalkers } from "./database.js"

// const walkers = getWalkers()

// document.addEventListener(
//     "click",
//     (theClickEvent) => {
//         const whatWasClickedOn = theClickEvent.target

//         if (whatWasClickedOn.dataset.type === "walker") {
//             window.alert(`This walker works in ${whatWasClickedOn.dataset.city}`)
//         }
//     }
// )




// export const Walkers = () => {
//     let walkerHTML = "<ul>"

//     for (const walker of walkers) {
//         const city = cities.find(c => c.id === walker.cityId)  
//         walkerHTML += `<li data-id="${walker.id}"
//                           data-city="${city.name}"
//                           data-type="walker">
//                           ${walker.name}
//                        </li>`
//     }

//     walkerHTML += "</ul>"
//     return walkerHTML

// }


// New Approach (had issues with undefined) -> Starting Fresh:

import { getWalkers, getCities } from "./database.js"

const walkers = getWalkers()
const cities = getCities()

// Event delegation stays the same
document.addEventListener("click", (theClickEvent) => {
    const target = theClickEvent.target

    if (target.dataset.type === "walker") {
        window.alert(`This walker works in ${target.dataset.city}`)
    }
})

export const Walkers = () => {
    let walkerHTML = "<ul>"

    for (const walker of walkers) {
        // Find the city object that matches the walker’s cityId not just display the city ID or undefined
        const cityObj = cities.find(c => c.id === walker.cityId)

        // If found, use the city’s name, otherwise fallback
        const cityName = cityObj ? cityObj.name : "Unknown City"

        walkerHTML += `<li 
            data-id="${walker.id}"
            data-city="${cityName}" 
            data-type="walker">
            ${walker.name}
        </li>`
    }

    walkerHTML += "</ul>"
    return walkerHTML
}
