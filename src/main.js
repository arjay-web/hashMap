import { HashMap } from "./hashMap.js";

const hash = new HashMap();

console.log(hash.hash("apple"));

hash.set("arvin", "dimunahan");
hash.set("arjay", "dimaunahan");
hash.set("yajra", "deluna");
hash.set("beth", "tapay");
hash.set("susana", "de luna");
hash.set("jaime", "dimaunahan");

console.log(hash.entries());
