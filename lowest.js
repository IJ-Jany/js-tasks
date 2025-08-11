const heights2 = [167, 190, 120, 165, 137];

function lowest(numbers){
    min = numbers[0]
for(num of numbers){
    if(num < min){
        min = num
    }
}
return min
}

const low = lowest(heights2)
console.log(low)