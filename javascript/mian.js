// const coding = ["js","php","java","python","cpp"];


//   const values  = coding.forEach( (item) => {
//     console.log(item);
//     return item

// })

// console.log(values);


// const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// // const newNums = myNums.filter((num) => {
// //    return num > 5
// // })

// const newNums = []

// myNums.forEach( (num) => {
//     if (num > 5) {
//        newNums.push(num) 
//     }
// })

// console.log(newNums);



const nums = [1,2,3,4,5,6,7,8,9,10]
 
//  const newNums = nums.map((num) => num + 10 ) 

const newNums = nums.map((num) => num * 17)
.map((num) => num + 2)
.filter( (num) => num >= 40)
 console.log(newNums);


 const myNums = [1,2,3,4,5,6];
//   const myTotal = myNums.reduce(function (acc, currval) {
//    console.log(`acc: ${acc} and curraval: ${currval}`)
   
//     return acc + currval
//   } , 6)
 
const myTotal = myNums.reduce( ( acc, curr) => acc + curr, 6)
  console.log(myTotal);

const shoppingCart = [
    {
        itemName : "js course",
        price : 2500
    },
      {
        itemName : "py course",
        price : 999
    },
      {
        itemName : "mobile dev course",
        price : 5999
    },
      {
        itemName : "data science course",
        price : 12999
    },
]
 
 const priceTopay = shoppingCart.reduce( (acc, item) => ( acc + item.price), 0)

console.log(priceTopay)


