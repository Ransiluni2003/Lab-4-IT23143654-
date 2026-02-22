const condition = true; // Change to false to see the rejection

const myPromise = new Promise((resolve, reject) => {
 if (condition) {
 resolve('Success!');
 } else {
 reject('Failure!');
 }
});

myPromise.then((result) => {
 console.log(result);
}).catch((error) => {
 console.log(error);
});
