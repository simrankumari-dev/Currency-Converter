import https from "https";
import readline from "readline";

//CLI mai hum agar kuch bhi create krna chate hai ya write krna chate hai for that we need to create an interface.
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const apiKey='14df6cde7a33f16723c45be8';
const url= `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;

const convertCurrency=(amount,rate)=>{
    return (amount*rate).toFixed(2);
}

https.get(url,(response)=>{
    let data='';
    response.on('data',(chunks)=>{
        data+=chunks;
    })
    response.on('end',()=>{
        const currencyData=JSON.parse(data).conversion_rates;
        //yha ham data mai bhot kuch hai that means object mai bhot kuch hai but hame sirf conversion_rates chahiye. and we know that to access property of object we use dot(.) operator. 
 
// Code / Notes me likha hai:
// amount = 90
// 👉 Matlab tumhe 90 USD (dollars) convert karna hai.

// currency = inr
// 👉 Tumhe conversion INR (Indian Rupees) me chahiye.

// 90 usd = how much inr
// 👉 Question: 90 USD kitne INR ke barabar hai?

// 1 usd = 84.9667 inr
// 👉 Yaha conversion rate diya hua hai → 1 Dollar = 84.9667 Rupees

// 90 usd = ?
// 👉 Ab hume calculate karna hai.

         

        rl.question('Enter the amount in USD:',(amount)=>{
            amount=parseFloat(amount);
            rl.question('Enter the target currency code(e.g., EUR,GBP,INR:',(target)=>{

                const rate=currencyData[target.toUpperCase()];
                if(rate){
                    console.log(`${amount} USD is approximately ${convertCurrency(amount,rate)} ${target.toUpperCase()}`)
                }
                else{
                    console.log("Invalid Currency Code");
                }
                rl.close();
            })
        })
    })
})
