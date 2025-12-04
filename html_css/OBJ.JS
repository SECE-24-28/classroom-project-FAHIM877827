let user ={
    name:"anu",
    age:20,
};
console.log(Object.keys(user));
console.log(Object.values(user));

user.city = "Chennai";
console.log(user);

user.age=30; // updating value //
console.log(user);

delete user.age;
console.log(user);

// for each loop  take each value one by one and print the value//

let array = [1,2,3,4,5];
array.forEach(x => {
        console.log(x);
});
// WE AREGOING TO UPDATE THE ARRAY : take one by one and modify it and give new array //
let array2 = [1,2,3,4,5];
let newarray = array2.map(n=> n*2);

    console.log(newarray);

// filter give all matching value //
let array3 = [1,2,3,4,5];
let passed = array3.filter(m => m > 2 );
    console.log(passed);
    