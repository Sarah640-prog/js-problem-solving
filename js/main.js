//Ex1:personalized
/*var userName =window.prompt("enter your name");
var userAge = window.prompt("enter your age");
var age=Number(userAge);
var birthYear=2026-age;
console.log('"Hello ' + userName + '! You are ' + age + ' years old and you were born in ' + birthYear + '"');*/








//Ex2: currency converter
/*var egp=window.prompt("enter the amount in EGP");
var usdRate = 47.22;
var eurRate = 54.35;
var gbpRate = 61.95;
var usd = (egp / usdRate).toFixed(2);
var eur = (egp / eurRate).toFixed(2);
var gbp = (egp / gbpRate).toFixed(2);
console.log('"'+ egp + " EGP" + " = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP"+'"');*/







//Ex3:Even or Odd Checker
/*var i = window.prompt("enter a number");
if (i % 2 === 0) {
    console.log('"' + i + ' is an even number"');
} 
else {
    console.log('"' + i + ' is an odd number"');
}*/






//Ex4:Time of Day Greeting
/*var time = window.prompt("enter the time in 24-hour format (0-23)");
if (time >= 0 && time < 12) {
    console.log(' Good morning!');
} else if (time >= 12 && time < 18) {
    console.log(' Good afternoon!');
} else {
    console.log( ' Good evening!');
}*/






//Ex5:Average Score Calculator
/*var score1 = +window.prompt("enter the first score");
var score2 = +window.prompt("enter the second score");
var score3 = +window.prompt("enter the third score");
var average = (score1 + score2 + score3) / 3;
if (average >= 50) {
  status = "pass";
}
else {
  status = "fail";
}
console.log('"Average: ' + average.toFixed(2) +" , Status: " + status + '"');*/







//EX6:Simple Calculator
/*var num1 = +window.prompt("enter the first number");
var num2 = +window.prompt("enter the second number");
var operator = window.prompt("enter the operator (+, -, *, /)");
var result;
switch (operator) {
  case "+":
    result = num1 + num2;
    break;
case"/":
result= num1 / num2;
break;
  case "*":
    result = num1 * num2;
    break;
    case "-":
    result = num1 - num2;
    break;
  default:
    result = "Invalid operator";
    }

  console.log('"' + num1 + " " + operator + " " + num2 + " = " + result + '"');*/







  //Ex7: Multiplication Table
  /*var num = +window.prompt("enter a number");
  for(var i=1; i<=10; i++){
  var result = num * i;
    console.log('"' + num + " x " + i + " = " + result + '"');
  }*/





// Ex8:Even Numbers Printer
 /*var num=" ";
   for(var i=2; i<=10; i+=2){
    num=num+i;
   }
   console.log(num);*/





   // Ex9:Factorial Calculator
   /*var factorial=1;
   for(var i=1;i<=5;i++){
    factorial=factorial*i;
   }
   console.log(factorial);*/





   //Ex10:Smallest Integer Finder
   /*var n=1;
   while(n*n<=50){
    n++;
   }
   console.log(n);*/



     


   //Ex11:Value Swapper
   /*var num1 = +window.prompt("enter the first number");
   var num2 = +window.prompt("enter the second number");
    num1 = num1 + num2;
    num2 = num1 - num2;
    num1 = num1 - num2;
   console.log('After swapping: num1 = ' + num1 + ', num2 = ' + num2);*/






   //Ex12:Movie Access Checker
   /*var age = +window.prompt("enter your age");
   var hasTicket = window.prompt("do you have a ticket? (yes/no)");
   if (age >= 18 || hasTicket === "yes") {
    console.log('"Access granted: true"');
  } else {
    console.log('"Access granted: false"');
  }*/






    //Ex13:Largest Number Finder
   /*var a = +window.prompt("enter the first number");
   var b = +window.prompt("enter the second number");
   var c = +window.prompt("enter the third number");
   var largest;
   if (a >= b && a >= c) {
    largest = a;
  } else if (b >= a && b >= c) {
    largest = b;
  } else {
    largest = c;
  }
  console.log('"The largest number is: ' + largest + '"');*/






  //Ex14:Salary Calculator
  /*var hour=+window.prompt("enter the number of hours");
  var rate=+window.prompt("enter the hourly rate");
  var salary=hour*rate;
  var overtime=0;

    if(hour>40){
        var Regular= 40 * rate;
        var overtime= (hour - 40) * rate * 1.5;
    }
    else{
        var Regular= hour * rate;
        var overtime=0;
    }
    var total= Regular + overtime;
    console.log('"Regular: $ ' + Regular + ', Overtime: $ ' + overtime + ', Total: $ ' + total + '"')*/





    //Ex15:BMI Calculator
    /*var weight=+window.prompt("enter your weight in kg");
    var height=+window.prompt("enter your height in m");
    var bmi= weight/(height*height);
    var category;
    if(bmi<18.5){
        category="Underweight";
    } else if(bmi>=18.5 && bmi<25){
        category="Normal weight";
    } else if(bmi>=25 && bmi<30){
        category="Overweight";
    } else {
        category="Obese";
    }
    console.log('" BMI: ' + bmi + " - " + category + '"');*/






    //Ex16:Shopping Cart Total
    /*var amount=+window.prompt("Enter the purchase amount");
    var discount=0;
    var tax= amount * 0.10;
    if(amount>100){
        discount= amount * 0.05;
    }
    var finalPrice= amount +tax - discount;
    console.log('"Subtotal: $' + amount + '", Tax: $' + tax + '", Discount: $' + discount + '", Final Price: $' + finalPrice + '"');*/






    //E17:ATM Simulator
    /*var operation=+window.prompt("choose an operation: 1= Balance, 2= Withdraw, 3= Deposit");
    var currentBalance=500;
    var amount;
    switch(operation){
        case 1:
            console.log('"Your balance is: $' + currentBalance + '"');
            break;
        case 2:
            amount=+window.prompt("Enter the amount to withdraw");
            if(amount>currentBalance){
                console.log('"No enough balance"');
            } else {
                currentBalance-=amount;
                console.log('"Withdrawal $' + amount + '. New balance: $' + currentBalance + '"');
            }
            break;
        case 3:
            amount=+window.prompt("Enter the amount to deposit");
            currentBalance+=amount;
            console.log('"Deposit $' + amount + '. New balance: $' + currentBalance + '"');
            break;
        default:
            console.log('"Invalid operation"');
    }*/







           // E18:FizzBuzz
          /* var output="";
              for(var i=1;i<=100;i++){
                  if(i%3===0 && i%5===0){
                    output=output+"FizzBuzz ";
                  } else if(i%3===0){
                      output=output+"Fizz ";
                  } else if(i%5===0){
                      output=output+"Buzz ";
                  } else {
                      output=output + i+" ";
                  }
              }
              console.log(output);*/





              //Ex19:Star Pattern Printer
              /*var rows=+window.prompt("enter the number of rows");
              for(var i=1;i<=rows;i++){
                var stars="";
                for(var j=1;j<=i;j++){
                    stars=stars+"*";
                }
                console.log(stars);}*/




                //Ex20:Sum of digits
               /* var num=window.prompt("enter a number");
                var sum=0;
               for(var i =0; i<num.length; i++){
                sum = sum + Number(num[i]);
               }
               console.log(" Sum of the digits:" + sum );*/
              




