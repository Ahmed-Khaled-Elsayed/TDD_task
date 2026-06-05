/*
Create a StringCalculator with the following requirements:

1) method Add(string numbers) that returns an integer.
	Start with the simplest test case of an empty string, then 1 number, then 2.
	An empty string should return a sum of 0.
	String of numbers can include 0, 1, or 2 integers (e.g. "", "1", "1,2").
	Add returns the sum of the integers provided in the string numbers.
	Remember to refactor after each test.

2) Allow the Add method to handle an unknown number of numbers (in the string).

3) Allow the Add method to handle new lines between numbers (instead of commas).
	The following input is ok: “1\n2,3” (will equal 6)

4) Calling Add with a negative number will throw an exception “negatives not allowed” - and the negative that was passed. 
	If there are multiple negatives, show all of them in the exception message.
*/

//v1
// export function addStr(str : string) : number
// {
// 	return 0;
// }



// v2
// export function addStr(str : string) : number
// {
// 	if(str==="")
// 		return 0;
// 	return Number(str);
// }




// v3
// export function addStr(str : string) : number
// {
// 	if(str==="")
// 		return 0;

// 	let arr:string[]=str.split(',');
// 	if(arr.length==1)
// 		return Number(arr[0]);

// 	return Number(arr[0])+Number(arr[1]);
// }




// v4
// export function addStr(str : string) : number
// {
// 	if(str==="")
// 		return 0;

// 	let sum:number=str.split(',').reduce((sum,n)=>sum+Number(n),0)
// 	return sum;
// }




// v5
// export function addStr(str : string) : number
// {
// 	if(str==="")
// 		return 0;

// 	let sum:number=str.split(/,|\n/).reduce((sum,n)=>sum+Number(n),0)
// 	return sum;
// }




// v6
export function addStr(str : string) : number
{
	if(str==="")
		return 0;

	let nums:number[]=str.split(/,|\n/).map(Number);
	let neg:number[]=nums.filter((n)=>n<0);

	if(neg.length>0)
	{
		throw new Error(`negatives not allowed: ${neg.join(",")}`);
	}

	let sum:number=nums.reduce((sum,n)=>sum+n,0);
	return sum;
}

