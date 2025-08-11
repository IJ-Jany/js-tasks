 

   function calculateElectronicsBudget (laptopQuantity, tableQuantity, mobileQuantity){
   var laptop = 35000;
   var tablet = 15000 ;
   var mobile = 20000;

    let laptopPrice = laptopQuantity * laptop;
    let tabletPrice = tableQuantity * tablet;
    let mobilePrice = mobileQuantity * mobile;

    return result = laptopPrice + tabletPrice + mobilePrice;
   }
   const totalMoney = calculateElectronicsBudget(4,7,10)

   console.log(totalMoney)