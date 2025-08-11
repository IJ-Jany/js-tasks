const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function smallest(numbers){
let small = numbers[0];
for(num of numbers){
    if(num.length < small.length){
        small = num;
    }
}
return small
}

var small = smallest(heights2)
console.log(small)