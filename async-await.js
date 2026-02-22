const condition = true; // Change to false to see the error handling

const myPromise = new Promise((resolve, reject) => {
 setTimeout(() => {
 if (condition) {
 resolve('Success with Async/Await!');
 } else {
 reject('Failure with Async/Await!');
 }
 }, 1000);
});

async function myFunction() {
 try {
 const result = await myPromise;
 console.log(result);
 } catch (error) {
 console.log(error);
 }
}

myFunction();
