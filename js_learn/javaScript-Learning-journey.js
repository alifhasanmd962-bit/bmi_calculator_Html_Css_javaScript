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

// let product = [{
//     Pant : 300,
//     MainProduct : 200,
//     price : 300 + 200,

// }];
// const answr = product.map((products) => {
//     return {
//         pant:products.Pant * 10 ,
//         MainProducts:products.MainProduct + 20, 
//         price:products.price + 1,
//     }
// });
// console.log(answr);  




// let frt= ['Orange', 'Apple', 'Jackfruits'];

// let fruits = frt.map((frts)=> {
//     return frts.toUpperCase();
// });
// console.log(fruits);


// let number = [2, 3, 4, 5, 6];


// let num = number.map((num) => {
//     return num * 2
// }
// );
// console.log(num);

// let introduce = [
//  {
//     Mango : 200,
//     Jackfruits : 300,
//     Total : 300 + 500 ,
//  }
// ];
// const output =  introduce.map((Asset) => {
//     return {
//         Mango:Asset.Mango * 10,
//         Jackfruits:Asset.Jackfruits + 100,
//         Total:Asset.Total * 100,
//     }
// });

// console.log(output);

// let numBr= [2,5, 10];

// const ans = numBr.map((num) => {return num * 2});
// console.log(ans);

//JavaScript filter () কণ্ডিশন এর উপর কাজ করে


// let number = [2, 4, 6, 9, 11, 15, 17, 20];

// const numBr = number.filter((Digit) => {return Digit >= 5});
// console.log(numBr);


// let Exam = [
    
//     {  Name: 'শাফি ', Mark: 60},
//     {  Name: 'করিম' , Mark: 90},
//     {  Name: 'ফাহিম' , Mark: 70},
//     {  Name: 'আলিফ', Mark: 75},
//     {  Name: 'ইসমাইল' ,Mark: 95},
//     {  Name: 'সফিক' , Mark: 97},
//     {  Name: 'অন্তর' , Mark: 60},

// ];

// let Examination = Exam.filter((information) => {
//     return information.Mark >= 80
// });
// console.log(Examination);


// let introduce = ['করিম','', 'আলিফ', '', '', 'মুবাশিরা'];
// let ansWr = introduce.filter((output) => {
//     return output !== ''
// });
// console.log(ansWr);

// let information = ['karim', 'rahim'];
// const inform = information.map ((ansWr) => {
//     return  ansWr.toUpperCase();
// });
// console.log(inform);

// let information = ['আনারস', 'আঙ্গুর','কলা', 'আম', 'কাঁঠাল' ];

// let inform = 'আ';

// const ansWr = information.filter((output) =>{
//     return output.includes('আ');
// });
// console.log(ansWr);


// let Product = [
//     {Headphone: 'Made in Bangladesh', Price : 2000 },
//     {Keyboard: 'Made in Dubai', Price : 400 },
//     {Computer: 'Made in China', Price : 50000 },
//     {Iphone: 'Made in India', Price : 100000 },
//     {Laptop: 'Made in Qatar', Price : 2000 },
// ];

// const output = Product.filter((Prodt) => {
//     return Prodt.Price >= 5000 
// });
// console.log(output);


// let introduce = (name) => {
//     console.log(name);

// };


// let ansWr = (name, age , operation) => {
//     let details =  `My name is ${name} and my age ${age}  years old.` 
//     operation(details);
// };

// ansWr ('Alif', 19 , introduce);

// let promise = new Promise((resolve, reject) => {

//     let boolean = true ;

//     if(boolean) {
//         resolve ('Thats right ');
//     }else{
//         reject('Thats not right');
//     }
// });

// promise.then((result) => {
//     console.log(result);
// });

// promise.catch((error) => {
//     console.log(error);
// });

// let promise = new Promise ((resolve, reject) => {
//     let age = 50;
    
//     if(age > 60){
//         resolve("That's right");
//     }else{
//         reject("That's not right");
//     }
// });

// promise.then((result) => {
//     console.log(result);
// });
// promise.catch((error) => {
//     console.log(error);
// })


// let promise = new Promise ((resolve , reject) => {
//    let age = 10;

//    if( age > 20){
//     resolve('Thats right');
//    }else{
//       reject('That is not right');
//    }
// });

// promise.then((result) =>{
//     console.log(result);
// });
// promise.catch((error) =>{
//     console.log(error);
// });

// let promise = new Promise ((resolve, reject) =>{
//      let num = 10;

//      if(num < 20){
//         resolve(' Thats right');
//      }else{
//         reject('Thats not right');
//      }
// } )

// promise.then((result) => {
//     console.log(result);
// })
// promise.catch((error) => {
//     console.log(error);
// });

// let introduce = ['rahim', 'karim', 'borkot'];
// let information = introduce.map((output) => {
//     return output.toUpperCase()
// } );

// console.log(information);


// let number = [2, 3, 4, 9];
// let num = number.map((numbs) => {
//     return numbs *  numbs
// });
// console.log(num);

// let num = [10, 20, 30, 40, 50, 60];

// let nums = num.filter((number)=> {
//     return number >= 40
// });
// console.log(nums);

// let introduce = ['Karim', 'Rakib', '', 'Ismail' ,'' , 'Rakib'];
// let mark = '';


// const information = introduce.filter((output) => {
//     return output !== mark
// });

// console.log(information);


// let number = [2, 4, 5, 6, 8, 1, 9, 6, ];

// const nums = number.filter((num) => {
//     return num % 2 === 0
//     return num % 2 === 0
// });
// console.log(nums);


// let countries = ['Bangladesh' ,'India', 'Pakistan', 'Dubai'];

// const country = countries.filter((output) => {
//     return  output.length > 6 
// });
// console.log(country);

// let mobile = [
//     { name:'Samsang', price: 20000 },
//     { name:'S 12 Ultra', price: 250000},
//     { name:'Symphone', price: 10000},
//     { name:'Lava', price: 8000},
//     { name:'Windos', price: 150000},
//     { name:'IPhone', price:270000},
//     { name:'One plus', price: 200000},
// ];

// let company  = mobile.filter((Phone) => {
//     return Phone.price >= 250000
// }); 

// console.log(company);

// let student = [
//     {name : 'রাফি', mark: 80, age : 18, status : 'regular'},
//     {name : 'বিসু', mark: 90, age : 19, status : 'irregular'},
//     {name : 'আকবর', mark: 70, age : 18, status : 'irregular'},
//     {name : 'আলিফ', mark: 70, age : 19, status : 'regular'},
//     {name : 'ইসমাইল', mark: 60, age : 17, status : 'irregular'},
//     {name : 'রাকিব', mark: 50, age : 16, status : 'regular'},
//     {name : 'করিম', mark: 60, age : 17, status : 'irregular'},
//     {name : 'রাহিম', mark: 70, age : 14, status : 'irregular'},
//     {name : 'বাসির', mark: 90, age : 15, status : 'irregular'},
//     {name : 'রাইহান', mark: 40, age : 19, status : 'regular'},
//     {name : 'সিদ্দিক', mark: 60, age : 21, status : 'regular'},
//     {name : 'মুবাসিরা', mark: 70, age : 20, status : 'irregular'},
//     {name : 'আকরাম', mark: 95, age : 21, status : 'regular'},
// ];
// let identity = student.filter((S) => {
//     return S.mark >= 60 && S.age >=  18 && S.status === 'regular'
// });

// console.log(identity)


// let mobile = [
//     { name:'Samsang', price: 20000 },
//     { name:'S 12 Ultra', price: 250000},
//     { name:'Symphone', price: 10000},
//     { name:'Lava', price: 8000},
//     { name:'Windos', price: 150000},
//     { name:'IPhone', price:270000},
//     { name:'One plus', price: 200000},
// ];

// let company  = mobile.map((phone) => {
//     if (phone.name.price < 200000){
//         return name.phone.price + 1
//     }else {
//         return phone.price
//     }
// }); 
// console.log(company);

// let introduce = ['rakim', 'akbar', 'basir','bisu'];
// let information = introduce.map((name) => {
//     if(name){
//       return name.toUpperCase();
//     }else {
//         return name;
//     }
// });

// console.log(information);

// let number = [2, 5, 6, 7, 9,];
// let num = number.reduce((total, many) => {
//     return total + many 
// }, 0);
// console.log(num);

// let student = [
//     {name : 'রাফি', mark: 80, age : 18, status : 'regular'},
//     {name : 'বিসু', mark: 90, age : 19, status : 'irregular'},
//     {name : 'আকবর', mark: 70, age : 18, status : 'irregular'},
//     {name : 'আলিফ', mark: 70, age : 19, status : 'regular'},
//     {name : 'ইসমাইল', mark: 60, age : 17, status : 'irregular'},
//     {name : 'রাকিব', mark: 50, age : 16, status : 'regular'},
//     {name : 'করিম', mark: 60, age : 17, status : 'irregular'},
//     {name : 'রাহিম', mark: 70, age : 14, status : 'irregular'},
//     {name : 'বাসির', mark: 90, age : 15, status : 'irregular'},
//     {name : 'রাইহান', mark: 40, age : 19, status : 'regular'},
//     {name : 'সিদ্দিক', mark: 60, age : 21, status : 'regular'},
//     {name : 'মুবাসিরা', mark: 70, age : 20, status : 'irregular'},
//     {name : 'আকরাম', mark: 95, age : 21, status : 'regular'},
// ];

// let  introduce = student.filter((inform) => {
//     if(inform){
//         return inform.mark >= 50 && inform.age >= 18 && inform.status === 'regular';
//     }else{
//         return false ;
//     }
// } )
// console.log(introduce);


// let number = [11, 5, 3, 20, 60, 1];
// let num = number.reduce((add,curr) => {
//     if(add > curr){
//         return curr;
//     }else{
//         return add;
//     }
// });
// console.log(num);

// let digit = [3,5,6,7,8, 20, 30, ];

// let number = digit.reduce((acc, cur) =>{
//     return  acc + cur 
// }, 0);
// console.log(number);

// const average = number / digit.length
// console.log(average);


//JavaScript DOM




// 1.getElementByID()
// 2.getElementsByClassName()
// 3.getElementsByName()
// 4.getElementsByTagname()
// 5.QuarrySelector()
// 6.QuarrySElectorAll()



//  let IDI = document.getElementById("IDI");
//  IDI.innerHTML = "Alif Hasan";

// let introduce = document.getElementsByClassName('ban')[0];
// introduce.innerHTML = "HELLO JAVASCRIPT";
// let connection = document.getElementsByName('bold')[0];
// connection.innerHTML = "PORTA HOBE";

// let introduce = document.getElementsByName("bold")[0]
// introduce.innerHTML = "I love you too"

// let information = document.getElementsByTagName("h3")[0]
// information.innerHTML = "Jan baby"

// let parent = document.querySelector(".ID1")
// console.log(parent.parentNode);

// let position = document.querySelector(".dilber")

// console.log(position.firstElementChild);
 
// function clickMe () {
//     document.getElementById("ID1").innerHTML = new Date ()
// }

// let ParentDiv = document.querySelector(".parent");
// console.log(ParentDiv.children);

// let symbol = document.querySelector(".numbers");

// console.log(symbol.nextElementSibling);


// let symbol = document.querySelector(".numbers");

// console.log(symbol.previousElementSibling);

// let div = document.createElement("div");
// div.id = "Alif Hasan";
// div.className = "Siam khan"
// // let text = document.createTextNode("Hello ! I love you Mubasira");
// // div.appendChild(text);
// let h1 = document.createElement("h1");
// div.appendChild(h1);
// let intro = document.createTextNode("Hello JavaScript");
// h1.appendChild(intro);



// document.body.appendChild(div);





// let section = document.createElement("Section");
// let write = document.createTextNode("I Love you m");
// section.appendChild(write);

// let div = document.createElement('div');
// section.appendChild(div);

// let p = document.createElement('p');
// div.appendChild(p);

// let write1 = document.createTextNode("hello JavaScript");
// p.appendChild(write1);
// section.id = "forever";
// div.className = "Just";
// p.id ="paragraph";
// document.body.appendChild(section);



// let ul = document.createElement("ul");
// ul.id = "menu";
// let list1 = document.createElement("li");
// ul.appendChild(list1);

// let write1 = document.createTextNode("Home");
// list1.appendChild(write1);

// let list2 = document.createElement("li");
// ul.appendChild(list2);

// let write2 = document.createTextNode("Products");
// list2.appendChild(write2);

// let list3 = document.createElement("li");
// ul.appendChild(list3);

// let write3 = document.createTextNode("About Us");
// list3.appendChild(write3);


// document.body.appendChild(ul);


// let script = document.createElement("Script");
// script.src = "index.js"
// document.body.appendChild(script)

// let menu = document.querySelector(".menu");


// function information (name){
//     let li = document.createElement("li");
//     li.textContent = name;
//     return li ;
// };
// menu.appendChild(information("Alif Hasan"));
// menu.appendChild(information("Siam"));
// menu.appendChild(information("Forhad"));

// let div = document.createElement('div');
// div.id = "item"
// let four = document.createTextNode("I love you");
// div.appendChild(four);
// let p = document.createElement("p");
// div.appendChild(p);
// p.className = 'pargh'
// let par = document.createTextNode("I love you Mubasira");
// p.appendChild(par);
// document.body.appendChild(div);


// let section = document.createElement("section");
// section.id = "sectionBC";
// let h1 = document.createElement("h1");
// section.appendChild(h1);

// let pargh = document.createTextNode("I love you M ");
// h1.appendChild(pargh);
// h1.className = "header"

// document.body.appendChild(section);


// let menu = document.querySelector("#menu");

// function createMenu (name){
//     let h1 = document.createElement("h1");
//     h1.textContent = name;
//     return h1;
// }

// menu.appendChild(createMenu("Alif Hasan"));
// menu.appendChild(createMenu("Kabir Khan"));
// menu.appendChild(createMenu("Sakib khan"));





// let menu = document.querySelector("#menu");

// function createMenu (Name, Age, Country){
//     let card = document.createElement("div");

//     let name1 = document.createElement("h1");
//     name1.textContent = Name;
//     card.appendChild(name1);

//     let name2 = document.createElement("p");
//     name2.textContent = Age;
//     card.appendChild(name2);

//     let name3 = document.createElement("p");
//     name3.textContent = Country;
//     card.appendChild(name3);

//     return card ;
// };


// menu.appendChild(createMenu("Alif", 19, "Bangladesh"));
// menu.appendChild(createMenu("Alif", 19, "Bangladesh"));
// menu.appendChild(createMenu("Alif", 19, "Bangladesh"));


// let menu = document.querySelector("#menu");

// function createMenu (name){
//    let div = document.createElement("div");
//    div.textContent = name;
//    return div;
// };

// menu.appendChild(createMenu('Alif'));

// let find = document.getElementById("note");

// console.log(find.textContent);


// let count = document.querySelector(".count");

// function creative (name){
//     let div = document.createElement("div");
//     div.textContent = name;
//     return div;
// }

// count.appendChild(creative("Alif Hasan"));
// let count = document.getElementById("count");
// console.log(count.textContent);

// let menu = document.querySelector(".menu");
// console.log(menu.innerHTML);


// let menu = document.querySelector(".menu");
// let h1 = document.createElement("h1");
// h1.innerText = "I Love You M"
// menu.appendChild(h1);


// let menu = document.querySelector("#menu");
// let Fragment =  document.createDocumentFragment();

// let arry = ["Python", "Ruby", "C##", "JavaScritpt", "CSS"];
// arry.forEach((language) =>  {
//     let li = document.createElement("li");
//     li.textContent = language;
//     Fragment.appendChild(li);
// })

// menu.appendChild(Fragment);


// let pargh = document.querySelector(".pargh");

// let fragment = document.createDocumentFragment();

// for (i = 0; i <= 5; i++){
//     let p = document.createElement("p");
//     p.textContent = i;
//     fragment.appendChild(p);


// }
// pargh.appendChild(fragment);


// let list = document.querySelector(".list");

// let fruit = ["Apple", "Orange", "Jackfruit", "Olive"];

// let fragment = document.createDocumentFragment();

// fruit.forEach ((fruits)=> {
//     let li = document.createElement("li");
//     li.textContent = fruits;
//     fragment.appendChild(li);
// });


// list.appendChild(fragment);


// let menu = document.querySelector("#menu");
// let list = document.createElement("li");
// list.textContent = "Home"

// menu.insertBefore(list, menu.firstElementChild);


// let list = document.querySelector("#list");

// let li = document.createElement("li");
// li.textContent = "Home"
// list.insertBefore(li, list.firstElementChild);

// let name = document.querySelector(".name");

// let names = ["Alif", "Mubas", "Forhad"];


//  let condition = names.map((names)=>{
//     let li = document.createElement("li");
//     li.textContent = names;
//     return li;
// });

// name.append(...condition);



// let menu = document.querySelector(".menu");

// let animal = ["Tiger", "Lion", "Dog", "Got",];

//   let ani = animal.map((name)=>{
//     let li = document.createElement("li");
//     li.textContent = name;
//     return li;
   
// });

// menu.append(...ani);


// let list = document.querySelector("#list");

// let li = document.createElement("li");
// li.textContent = "About";

// list.insertBefore(li,list.firstElementChild);



// let menu = document.querySelector(".menu");

// let li = document.createElement('li');
// li.textContent = "Service";

// menu.appendChild(li);

// menu.insertBefore(li,menu.fir);


// let menu = document.querySelector(".menu");

// let arry = ["Alif", "Rakib", "Karim", "Basir"];

// let names = arry.map((name)=>{
//     let li = document.createElement("li");
//     li.textContent = name;   
//     return li; 
// });

// menu.append(...names);

//  let menu = document.querySelector(".menu");

//  let arry = [1, 2, 3, 4, 5];
//  let fragment = document.createDocumentFragment();

//  arry.forEach (function(array){
//     let li = document.createElement("li");
//     li.textContent = array;
//     fragment.appendChild(li);
//  });
//  menu.appendChild(fragment);


// let menu = document.querySelector(".menu");

// let arry = ['Apple', 'Jackfruit', 'Orange'];

// let fragment = document.createDocumentFragment();

// arry.forEach((fruits)=>{
//    let li = document.createElement("li");
//    li.textContent = fruits;
//    fragment.appendChild(li);
// })

// menu.appendChild(fragment);


// let menu = document.querySelector(".menu");

// menu.insertAdjacentHTML("beforebegin", "<h2> I love you m</h2>");
// menu.insertAdjacentHTML("afterbegin", "<h2> I love you m</h2>");
// menu.insertAdjacentHTML("afterend", "<h2> I love you m</h2>");
// menu.insertAdjacentHTML("beforeend", "<h2> I love you m</h2>");

//ReplaceChild  

// let menu = document.querySelector(".menu");

// let list1 = document.createElement("li");
// list1.textContent = "Mubasira Akter";

// let list2 = document.createElement("li");
// list2.textContent = "Alif Hasan"
// menu.replaceChild(list1, menu.lastElementChild);
// menu.replaceChild(list2, menu.firstElementChild);

//RemoveChild 

// let menu = document.querySelector(".menu");

// menu.removeChild(menu.lastElementChild);

// Clone 

// let menu = document.querySelector(".menu");
//  let cloneNode = menu.cloneNode(true);

//  document.body.appendChild(cloneNode);


// let menu = document.querySelector(".menu");

// let li = document.createElement("li");
// li.textContent = "Alif hasan"
// menu.replaceChild(li, menu.firstElementChild);

// let menu = document.querySelector(".menu");

// menu.removeChild(menu.firstElementChild);


// let menu = document.querySelector(".menu");
// let cloneNode = menu.cloneNode(true);

// document.body.appendChild(cloneNode);


// let menu = document.querySelector(".pro");

// let cloneNode = menu.cloneNode(true);
// document.body.appendChild(cloneNode);


//  SetAttribute

// let btn = document.querySelector("#btn");

// if(btn){
//     btn.setAttribute("class", "button");
// }

// Get Attribute

// let btn = document.querySelector("#btn");

// if(btn){
//     let buttons = btn.getAttribute("username");
//     console.log(buttons);
// }
  

//RemoveAttributive 

// let button = btn.removeAttribute('username');
// console.log(button);

//hasAttributive 

// let button = btn.hasAttribute("id");
// console.log(button);

// let pargh = document.querySelector("#pargn");

// pargh.style.color = "red"
// pargh.style.background = "red"
// pargh.style.width = "100px"
// pargh.style.color = "red"
// pargh.style.color = "red"


// let pargh = document.querySelector(".pargh");

// let style = getComputedStyle(pargh);
// console.log(style.backgroundColor);

// let p = document.querySelector(".ptage");

// p.paragraph = "Alif Hasan"
// console.log(p.paragraph);


// let pargh = document.querySelector("#pargh");

// pargh.classList.add("Alif", "Hasan");
// pargh.classList.remove("Alif");
// pargh.classList.replace("Hasan","Siam");

// let style = document.querySelector("#style");
// let width = style.offsetWidth;
// let height = style.offsetHeight;

// console.log(width,height);

// function clicked (){
//     alert("Hello World");
// }

// function cliked (){
//     alert("World for this for me ");
// }


// let button = document.querySelector("#btn");

// button.addEventListener("mouseenter", function(){
//     alert("I love you");
// });

// আইডি (#) দিয়ে ফর্মটাকে সিলেক্ট করলাম
// const form = document.querySelector('#amazonLoginForm'); 

// form.addEventListener('submit', (event) => {
//     event.preventDefault(); // পেজ রিলোড হওয়া আটকালো
    
//     console.log("পেজ রিলোড ছাড়া লগইন সাকসেসফুল মিয়া ভাই!");
// });

// addEventListener("unload", function(){
//         console.log("I love you");
//     });

// let track = document.querySelector("#track");


// function mouseEvent (e){
//     console.log(e.type);
// }

// track.addEventListener("mousedown", mouseEvent);
// track.addEventListener("mouseup", mouseEvent);
// track.addEventListener("click", mouseEvent);
// track.addEventListener("dblclick", mouseEvent);
// track.addEventListener("mouseover", mouseEvent);
// track.addEventListener("mouseout", mouseEvent);
// track.addEventListener("mouseenter", mouseEvent);
// track.addEventListener("mouseleave", mouseEvent);
//  track.addEventListener("mousemove", mouseEvent);

// track.addEventListener("mousedown", (e)=>{
//     console.log(e.type);
// });


// track.addEventListener("mouseup", (e)=>{
//     console.log(e.type);
// });

// track.addEventListener("click", (e)=>{
//     console.log(e.type);
// });

// let track = document.querySelector("#track");

// track.addEventListener("mouseover", (e)=>{
//     console.log(e.type);
// });


// let box = document.querySelector("#box");

// function keyEvent (e){
//     console.log(e.key);
// }

// box.addEventListener("keydown", keyEvent);
// box.addEventListener("keyup", keyEvent);
// box.addEventListener("keydown", keyEvent);

// window.onscroll = function (){
//     console.log("scrolled");
// }
// window.addEventListener("scroll",()=>{
//     alert("Go to scrolled")
// })

// let scroller = 0;

// window.addEventListener("scroll", ()=> {

// let newScroller = window.scrollY || document.documentElement.scrollTop;
//     if(newScroller > scroller ){
//         console.log("Scroll is down")
//     }else{
//         console.log("Scroll is up");
//     }

//     scroller = newScroller;
// });

// window.onscroll = function (){
//     console.log("go to scrolled");
// }

// window.addEventListener("scroll", ()=> {
//     alert("go to scrolled");
// });

// let scroll = 0;

// window.addEventListener("scroll", ()=>{
//     let newScroller = window.scrollY || document.documentElement.scrollTop;
    
//     if(newScroller > scroll){
//         console.log("Scroll is down");
//     }else{
//         console.log("Scroll is up");
//     }
//     scroll = newScroller;
// });

// let MyInput = document.querySelector("#MyInput");

// MyInput.addEventListener("focus", (e) => {
//     e.target.style.backgroundColor = "red";
//     e.target.style.color = "white";
// });

// MyInput.addEventListener("blur", (e) => {
//     e.target.style.backgroundColor = "black";
//     e.target.style.color = "white";
// });

// let MyInput = document.querySelector("#MyInput");

// MyInput.addEventListener("focus",function(e){
//    e.target.style.backgroundColor = "red";
//    e.target.style.color = "white";
// });

// MyInput.addEventListener("blur",function(e){
//    e.target.style.backgroundColor = "yellow";
//    e.target.style.color = "tomato";

// }); 

// document.querySelector("h1").innerHTML = "Subscribe Now"
 
// let box = document.querySelector(".box")

// box.style.backgroundColor = "red";
// box.style.width = "100px";
// box.style.height = "100px";

// document.getElementById('box1').style.color = "yellow";

// let box =  document.querySelectorAll("li");
// box[2].style.color = "red";

// box.forEach ((i)=>{
//     i.style.backgroundColor = 'red';
//     i.style.color = 'white';
//     i.style.fontFamily = 'Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;';

// });

// let headTitle = document.querySelector("h1");
// headTitle.innerText = headTitle.innerText + ""

// let box =document.querySelectorAll(".box");
// box[0].innerText = "boxes1";
// box[1].innerText = "boxes2";
 
// let newNum = 1;
// for (boxes of box){
//     boxes.innerText = `"Box No ${newNum}"`;
//     newNum++;
// }

// for (let i = 0; i < box.length; i++){
//     box[i].innerText = `Box No ${ i }`;
// 

// Create Element 

// let learnBtn = document.createElement("button");
// learnBtn.innerText  = "Learn More";

// let heroArea = document.querySelector(".hero");
// heroArea.append(learnBtn) // fast
// heroArea.prepend(learnBtn) // last
// heroArea.before(learnBtn) // বক্স এর উপর এ
// heroArea.after(learnBtn) // বক্স এর নিচে এ

// Add Element

// let adD = document.createElement('li');
// adD.textContent = "Jackfruits";
// let ulList = document.querySelector("ul");
// ulList.appendChild(adD);
 
// function addFruits (nameFruits){
//      let adD = document.createElement("li");
//      adD.innerText = `${nameFruits}`
    
//      let ulList = document.querySelector("ul");
//      ulList.appendChild(adD);
// }

// addFruits("Apple");
// addFruits("Jackfruits");
// addFruits("Orange");
// let edit = document.createAttribute("li");
// edit.innerText = "Orange";

// let inFr = document.querySelector("li");
// inFr.firstElementChild(edit);

// const body = document.getElementById("body");
// const button = document.querySelectorAll("li");

// const blueColor = document.querySelector(".blue");

// blueColor.addEventListener("click", ()=> {
//     body.style.backgroundColor = "orange";
// })

// const body = document.getElementById("body");
// const button = document.querySelectorAll("li");


// button.forEach((value)=>{
//    value.addEventListener("click", function(){
//         let  className = this.classList.value
//          if(className=== "blue"){
//             body.style.backgroundColor = "orange"
//          }else if (className === "yellow"){
//              body.style.backgroundColor = "red"
//          }else if (className==="pink"){
//              body.style.backgroundColor = "white"
//          }else{
//              body.style.backgroundColor = "green"
//          }
//          console.log("রং এর নাম", this.className);
//    });
// })


let body = document.getElementById("body");
let button = document.querySelectorAll("li");

button.forEach((value)=>{
    value.addEventListener("click", function(){
        let className  = this.classList.value
        if(className=== "red"){
            body.style.backgroundColor ="orange"
        }else if(className=== "black"){
            body.style.backgroundColor ="green"
        }else if (className=== "yellow"){
            body.style.backgroundColor ="white"
        }else if(className=== "black"){
            body.style.backgroundColor ="green"
        } else{
            body.style.backgroundColor ="black"
        }
    });
})
