// LeetCode -  2723. Add Two Promises
async function addTwoPromises(promise1, promise2) {
  const value1 = await promise1;
  const value2 = await promise2;
  return value1 + value2;

  // The above is one way and below is one way of solving this problem

  // const [value1,value2]=await Promise.all([promise1,promise2])
  // return value1+value2
}

const prom1 = new Promise((resolve) => setTimeout(() => resolve(2), 20));
const prom2 = new Promise((resolve) => setTimeout(() => resolve(5), 60));

addTwoPromises(prom1, prom2).then(
  (res = (res) => {
    console.log(res);
  }),
);
