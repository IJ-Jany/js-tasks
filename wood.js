function totalWood(chairQuantity, tableQuantity, bedQuantity){
    const chairWood = 5;
    const tableWood = 12;
    const bedWood = 25;

    const chairWood1 = chairWood * chairQuantity;
    const tableWood1 = tableWood * tableQuantity;
    const bedWood1 = bedWood * bedQuantity;

    const wood = chairWood1 + tableWood1 + bedWood1;

    return wood;

}

const woodNeed = totalWood( 4, 1, 2)
console.log(woodNeed)