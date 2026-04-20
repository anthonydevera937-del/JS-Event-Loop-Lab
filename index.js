// Step 1: Synchronous Execution
console.log("--- Step 1 ---");
console.log("A");
console.log("B");
console.log("C");

// Step 2: Macrotasks (setTimeout)
console.log("\n--- Step 2 ---");
console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 0);
console.log("End");

// Step 3: Microtasks (Promises)
// Note: Lalabas ito pagkatapos ng sync code sa Step 2
Promise.resolve().then(() => {
  console.log("Promise (Step 3)");
});

// Step 6: Advanced Flow Challenge
console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);
Promise.resolve().then(() => {
  console.log("C");
});
console.log("D");

/* SUBMISSION REQUIREMENT - Step 6.1 Prediction:
  Output: 
  A
  D
  C
  B
  
  Explanation: 
  A and D are synchronous. 
  C is a Microtask (Promise), so it runs after sync code. 
  B is a Macrotask (setTimeout), so it runs last.
*/