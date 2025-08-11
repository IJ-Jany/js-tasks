
function totalSum(numbers){
  const odds= [];
 for ( const number of numbers){
    if (number % 2 !== 0){
      odds.push(number) 
    }
 }
 let sum = 0;
 for (number of odds){
    sum += number;
 }
 const count = odds.length;
  const result = sum / count;
  return result;
}



const numbers = [ 25, 8, 14, 22, 15, 6, 1, 2]

console.log(sum)

