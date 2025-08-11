
function leapYear (year){
    if(year % 4 === 0 && year !== 100){
        console.log(true)
    }else if (year % 100 === 0 && year % 400 === 0){
        console.log(true)
    }
    else{
        console.log(false)
    }

}

const result = leapYear(2000);
