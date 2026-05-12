const add = require("./app");

if (add(2, 3) === 5) {
  console.log("Cache workflow test passed");
} else {
  throw new Error("Cache workflow test failed");
}