const height = [45, 67,52, 74, 34,66,73]

function getMax(numbers){
    let max = numbers[0];
    for( const num of numbers){
       if( num > max){
        max = num;
       } 
    }
    return max
}

const max = getMax(height)
console.log('max value is' , max)


/// most min value















const weights= [72, 22, 46, 25, 31, 28, 15]

function getMin(numbers2){
    let  min = numbers2[0];
    for( num2 of numbers2){
        if(num2 < min){
            min = num2;
        }
    }
    return min
}

const minimum = getMin(weights);

console.log(' minimum weight is ', minimum)