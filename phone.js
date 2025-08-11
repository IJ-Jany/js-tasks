    const phones = [
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ];

    function findAveragePhonePrice (numbers){
       let  sum = 0;
        for(let phones of numbers){
            sum += phones.price;
         }
        
        let count = numbers.length;
    let result = sum / count;
    return result;
    }

    const avgPrice = findAveragePhonePrice(phones)
    console.log(avgPrice)