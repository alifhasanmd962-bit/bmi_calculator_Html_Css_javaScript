// var Compi = 'lorem boy '
// console.log(Compi.toUpperCase()); //big
// console.log(Compi.toLowerCase()); //small
// var myfd = 'Alif, bal,  fal';

// console.log(myfd.split('Alif'));
// console.log(myfd.indexOf("f"));

// num1 = '20.54575'
// num2 = 30;

// num1 = parseInt(num1);
// Total = num1 + num2
// console.log(Total);

//  var num1 = 20;
 
// num1 = num1 + "";
// console.log( typeof num1);

//If esle statements
// var a = 10;

// if ( a > 13){
//     console.log('This is a right')
// }
// else if(a > 9){
//     console.log('This is incorrect')
// }else{
//     console.log("Two incorrect")
// }
// let fruits = 'apple';
// switch (fruits) {
//     case 'apple':
//         console.log('this is a apple')
//         break;
//     case 'orange':
//          console.log('this is a orange')
//          break;
//     default:
//         console.log('this is a not match fruits')
//         break;
// }

// var week3 = 'Monday'

// switch(week3){
//     case 'Tuesday':
//         console.log('This ia a Fourth day');
//     break;
//     case 'Sunday':
//         console.log('This is a second day');
//     break;
//     case 'Monday':
//         console.log('This is a 3rd day');
//     break;
//     default:
//     console.log('This is not match');           
// }

// let a = 20;
// let b = 30;
//  const total = a / b
//  switch(total){
//     case a + b :
//         console.log( a + b);
//     break;
//     case a - b :
//         console.log( a - b );
//     break;
//     default:
//         console.log( a * b )    
        
//  }

// let motTaka = 2000;
// let motTakas = 2000;
// let akjon1 = 1500;
// let akjon2 = 500;
// let ans;

// switch(true){
//     case (motTaka < akjon1):
//          ans = 'right';
//     break;
//     case(akjon1 <= motTaka ):
//       ans = 'correct';
//     break;
//     default:
//           ans = 'incorrect';    
// }
// console.log(ans);
 

//Date Object 

// let myDate = new Date ();

// console.log(myDate.toTimeString ());
// console.log(myDate.getMonth ());
// console.log(myDate.toMonthstring ());
// console.log(myDate.toTimeString ());
// console.log(myDate.toTimeString ());
// console.log(myDate.toTimeString ());
// console.log(myDate.toTimeString ());

// let animal = ['dog', 'deer', 'lion'];
// animal.push('tiger');
// animal.pop();

// animal.shift()
//  animal.unshift('monkey')
// animal.splice(0,1,'tiger');
// console.log(animal.slice(1,2));

// for(var i = 0; i <= 10; i++ ){
//     console.log(i);
// }


// var fruits = ['apple', 'oragne', 'jackfruits', 'jk;jfs;', 20 ];

// for(var i = 0;  i < fruits.length; i++){
//     console.log(fruits[i]);
// }

// let myFd = ['alif', 'siam', 'miraj', 'robiul']

// for(let sum = 0; sum < myFd.length; sum++){
//     console.log(myFd[sum]);
// }
// let num = 0;
// while( num <= 20){
//     console.log(num);
//     num++;
// }

// function introduce (num1, num2){
//     let resutl = num1 * num2
//     return resutl;

// }
// const ans = introduce ( 10, 20)
// console.log(ans);
// function address (yourname, email, contact ){
//     this.yourname = yourname;
//     this.email = email;
//     this.contact = contact; 
// }
// const result = new address ('Alif', 'alifhasanmd962@gamil.com', 017555654232)
// console.log(result);

// function address(name ,age, email, phoneNumber){
//     this.name = name;
//     this.age = age;
//     this.email = email;
//     this.phoneNumber = phoneNumber;

//     this.showme = function () {
//        console.log(this.name);
//        console.log(this.age);
//        console.log(this.email);
//        console.log(this.phoneNumber);
//     }
// }
// let result = new address ("Alif", 20, "alifhasanmd962@gmail.com", '017655454656');
// result.showme ();

// function introduce (fullName, age , nationality, phoneNumber){

//     this.fullName = fullName;
//     this.age = age;
//     this.nationality = nationality;
//     this.phoneNumber = phoneNumber;

// }
// var results = new introduce ('Alif Hasan', 20, 'Indian', 
// '01754556887')
// var result = new introduce ('Hasan', 20, 'Bangladeshi', '0175686489486');

// var Rs = new introduce ('Rakib', 20, 'Rician', '0175686489486');
// console.log(Rs);
// console.log(results);
// console.log(result);

// function information (Name, Country, phoneNumber, Male){
//     this.Name = Name;
//     this.Country = Country;
//     this.phoneNumber = phoneNumber;
//     this.Male = Male;

//     this.showMe = function () {
//        console.log(`${this.Name}, ${this.Country}, ${this.phoneNumber}, ${this.Male}`);
//   }
// }
// let output = new information ( 'Alif Hasan', 'Bangladesh',  '01765565665', 'Man');
// let ans = new information ('Mubasira Akter',  'Bangladesh', '01954545455', 'Female');
// ans.showMe();

// output.showMe (); 




//Ternary Operator 
// let i = 10;
// let myCondition = (i < 20) ? "Right Answer" : "Incorrect Answer";
// console.log(myCondition);



//Break statement
// for (var i = 0; i <= 10; i++){
//     if(i==5){
//         console.log('Break Now');
//         continue;

//     }
//     console.log(i);
// }



//JavaScript Scope...........



//Global Scope
// let fullName =  'Alif';
// function ans(){
//     console.log(fullName);
// }
// ans ();




// //Function Scope or Local Scope
// function num0 (){
//     var num = 10;
//     console.log(num);
// }
// num0();



//Block Scope 

// {
//     let fullname = 'Alif';
//      console.log(fullname);

// }
   


//Function Expression 
// var Expression = function fullName (){
//     console.log('I love JavaScript')
// }
// Expression();

// let uservalueOne = prompt("Input the Number of One");
// let uservalueTwo = prompt("Input the Number of Two");

// uservalueOne = parseInt(uservalueOne);
// uservalueTwo = parseInt(uservalueTwo);

//  const resultOne = uservalueOne +  uservalueTwo
//  const resultTwo = uservalueOne -  uservalueTwo
//  const resultThree = uservalueOne *  uservalueTwo
//  const resultFour = uservalueOne /  uservalueTwo
//  const resultOneFive = uservalueOne %  uservalueTwo

//  document.write('Output1 :'+ resultOne + '<br>') ;
//  document.write('Output2 :'+ resultTwo + '<br>') ;
//  document.write('Output3 :'+ resultThree + '<br>') ;
//  document.write('Output4 :'+ resultFour + '<br>') ;
//  document.write('Output5 :'+ resultOneFive + '<br>') ;

//  let userValueOne = 10;
//  let userValueTwo = 20;
  

//  const result1 = userValueOne +  userValueTwo 
//  const result2 = userValueOne -  userValueTwo 
//  const result3 = userValueOne *  userValueTwo 
//  const result4 = userValueOne /  userValueTwo 
//  const result5 = userValueOne %  userValueTwo 

//  console.log('Output1:' +  result1 );
//  console.log('Output2:' +  result2 );
//  console.log('Output3:' +  result3 );
//  console.log('Output4:' +  result4 );
//  console.log('Output5:' +  result5 );

// function introduce(name = 'Alif Hasan'){ {dauflt perametar}
//     console.log(name);
// }
// introduce('Rakib Hasan');



//Rest Parameter

// function number (a,b, ...number  ){
//     console.log(a,b,number);
// }
// number(1, 2, 3, 4, 5, 8, 9, );



//Spread Operator 


// var number = [1, 2, 3, 4 , 5];
// var number1 = [...number, 56, 4];
// console.log(number1);



//Advansed JavaScript Object 


// function introduce (name, age , email){
//     return{
//         name,
//         age,
//         email,
//     }
// }
// console.log(introduce('alif', 20, 'alifhasn962@gmail.com'));

// for in (Object  এর ক্ষেত্রে ব্যবহার)
// for of ( Array এর ক্ষেত্রে ব্যবহার )

//For of 

// let array = [1, 2, 3, 4, ];

// for(newarray of array){
//     console.log(newarray);
// }


// var fullname = ['Alif', 'Hasan','Rakib','Ismail'];
// for(information of fullname){
//     console.log(information);
// }



// for in


// let object = {
//     Name: 'Alif',
//     Age:  19,
//     Country:'Bangladesh'
// }
// for (introduce in object){
//     console.log(object[introduce]);
// }

// let ans = {
//   Name : 'Alif Hasan',
//   Age  : 19,
// }
// for(introduce in ans){
//     console.log( 'Full-Address:'+ ans[introduce]);
// }

//Object Destructurin 

// let introduce = {
//    Name : 'Alif',
//    age : 20,
//    Country: "Indian",
// }
// const {Name, age,Country} = introduce;
// console.log(Name);
// console.log(Name, age, Country);



// var person = {
//     fullname : 'Alif',
//     country : 'Bangladesh',
// }
// const {fullname, country} = person;
// console.log(fullname, country);

// export ar import 
// export let paragraph = " Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus est aperiam sunt distinctio voluptates, eveniet officia impedit porro asperiores accusantium saepe nam eaque ipsa placeat nobis beatae! Enim, illo culpa.";  


//JavaScript Constructor

// class employee {
//     constructor(name, age , country, email) {
//         this.name = name;
//         this.age = age;
//         this.country = country;
//         this.email = email;
//     }

//      showMe  (){
//         console.log(`${this.name}, ${this.age}, ${this.country}, ${this.email}`);
//     }

// }
// let complement = new employee ('Alif Hasan', 20, 'Bangladesh', 'alifhasanmd962@gamil.com');

// complement.showMe ();



// function information (name, age, country, male , phoneNumber){
//      this.name = name;
//      this.age = country;
//      this.male = male ;
//      this.phoneNumber = phoneNumber;

//      this.showMe = function () {
//         console.log(`${name}, ${age}, ${country}, ${male}, ${phoneNumber}`);
//      }
// }
// let introduce = new information('Alif Hasan', 19 , 'Bangladesh', 'men', '01754656455');
// introduce.showMe ();

//Class Expression 

// let introduce = class  {
//    constructor(name, age, country){
//      this.name = name;
//      this.age = age;
//      this.country = country;
//    }
// }
// let  information =  new introduce ('Alif', 19 , 'Bangladeshi');
// console.log(information);



//JavaScript Static Methods

// class information {
//     static fun() {
//         console.log('Alif');
//     }
// }
//  information.fun();


//JavaScript inheritance 


// class parents {
//     myAssets1 (){
//           console.log('Hello Bangladesh');
//     }
//     myAssets2 () {
//         console.log('Hello India');
//     }
// }

// class myself extends parents {
//     mynewAssets() {
//         super.myAssets1();
//         super.myAssets2();
//     }
// }
// const information = new myself;
// information.mynewAssets();



// class information {
//     constructor(name, age , phonenumber){
//         this.name = name;
//         this.age = age;
//         this.phonenumber = phonenumber;
//     }
//     introduce () {
//         console.log(`${this.name},${this.age}, ${this.phonenumber}`);
//     }
// }

// class myself extends information{
//     mynewself (){
//         super.introduce();
//     }
// }
// let output = new myself ('Alif', 19, '01754545454');
// output.mynewself();





// class parents {
//     constructor(name, age , email, phonenumber){
//         this.name = name;
//         this.age = age;
//         this.email = email;
//         this.phonenumber = phonenumber;
//     }

//     showme (){
//         console.log(`${this.name}, ${this.age}, ${this.email}, ${this.phonenumber}`);
//     }
    
//    father () {
//         console.log('My have many money for my father');
//    }

//    mygrandfather (){
//       console.log('My all Asset');
//    }

//    mygrandmother (){
//       console.log('my every Asset');
//    }
// }

// class everybody extends parents{
//     every (){
//         super.showme();
//         super.father();
//         super.mygrandfather();
//         super.mygrandmother();
//     }
// }
// const output = new everybody ('Alif', 19, 'alifhasanmd962@gamil.com', '01756545656');
// output.every();


// class  parents{
//     myfirstAssets (){
//         console.log('My father every Assets');

//     }

//     mysecondAssets () {
//         console.log('My father and mother every Assets');

//     }
// }
// class mynewAssets extends parents {
//     myAssets () {
//         super.myfirstAssets();
//         super.mysecondAssets();
//     }
// }
// let information = new mynewAssets();
// information.myAssets();


//Arrow Function Expression

// let month = (first, second) => {
//   console.log('Hello friend');
// }
// month();


// "use strict"
// num = 20;
// console.log(num);

//ForEach 

// let fruits = ['Apple', 'Orange',];

// fruits.forEach((i) => {
//     console.log(i);
// })


// var animal = ['Tiger', 'Lion', 'Dog'];
// animal.forEach(function(i){
//     console.log(i)
// })


//JavaScript map ()


let number = [2, 3, 4, 5, 6, 7];

const squareNumber = number.map((num) => num * 2);
console.log(squareNumber);

let pantprice = 300;
let mainprice = 200;

let product = {
    Pant : pantprice,
    MainProduct : mainprice,
    price : Pant + MainProduct,

}
const answr = product.map((products) => {
    return {
        pant:products.pant *10 ,
        MainProducts:products.MainProduct + 20, 
        price:products.price + 1,
    }
});
console.log(answr);  