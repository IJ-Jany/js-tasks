
function inchToFeet (inch){
  const feet = inch / 12;
  const feetNumber = parseInt(feet);
  const inchRemaining = inch % 12;
   const result = feetNumber + '  feet' + inchRemaining + '  inch'
  
  return result;
}

const height = inchToFeet(67);
console.log(height)
