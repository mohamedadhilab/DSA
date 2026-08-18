//*****Linear search******


// function linearsearch( arr,target){
//      for(let i=0;i<arr.length;i++){
//         if(arr[i]==target){
//             return i;
//         }
//      }
//      return -1

// }

// console.log(linearsearch([2,3,4,5,6],6))
// console.log(linearsearch([2,3,4,5,6],5))


// function largestele(arr){
//     let sum =0
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>sum){
//             sum=arr[i];
//         }
//     }
//     return sum;
// }

// console.log(largestele([10, 20, 30, 40, 50]))


//  function seclargestele(arr){
//     let small =arr[0]
//     let secsmall=arr[0]
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<small){
//             secsmall=small;
//             small=arr[i];
//         } else if (arr[i] <secsmall && arr[i] !== small) {

//             secsmall = arr[i];

//         }
//     }
//     return seclar
// }
// console.log(seclargestele([12, 5, 8, 3, 10, 3, 7]))


// function smallele(arr){
//     let small=arr[0]
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<small){
//             small=arr[i];
//         }
//     }
//     return small;
// }

// function rev(arr){
//     let ar=[]

//     for(let i=arr.length-1;i>=0;i--){
//         ar.push(arr[i])
//     }
//     return ar
// }
// function evencount(arr){
//     count=0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2==0){
//             count++;
//         }
//     }
//     return count ;
// }

// function sum(arr){
//     let sum =0
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i]
//     }
//     return sum 
// }

// function duplicate(arr){
//     let count=0;
//     for(let i=0;i<arr.length;i++){
//         for(let j=i;j<arr.length;j++){
//             if(arr[i]==arr[j]){
//                 count++;
//             }
//         }
//     }
//     return count;
// }

// function palindrom(str){
//  arr=str.split("")
//  let n=arr.length;
//  for(let i=0;i<arr.length;i++){
//     if(arr[i]!==arr[n-i]){
//         console.log("noit palindrom")
//     }else{
//         console.log(" palindrome")

//     }
//  }
 
// }

// class Node {
//     constructor(data) {
//         this.data = data;
//         this.next = null;
//     }
// }


// let node1 =new Node(10)
// let node2 =new Node(20)
// let node3 =new Node(30)
// let node4 =new Node(40)


// let head =node1;
// node1.next=node2;
// node2.next=node3
// node3.next=node4;


// function printList(head) {
//     let current = head;

//     while (current !== null) {
//         console.log(current.data)
//        current = current.next;
//     }
//     return false ;
// }

// function insertAfter(head, target, value) {
//     let current=head;
//      let newNode = new Node(value);

//     while(current !==null){
//         if(current.data==target){
//             newNode.next = current.next;

//             current.next = newNode;
//             return head;

//         }
//         current =current.next;
//     }

// }

// head = insertAfter(head, 20, 25);

// // printList(head);
// function deleteNode(head, value) {
//     let current = head;
//     while(current.next !== null){
//         if(current.next.data==value){
//             current.next=current.next.next;
//             return head;
//         }
//         current=current.next;
//     }
// }

// head = deleteNode(head, 30);

// printList(head);

// function addAtBeginning(head, value) {
//     let newNode = new Node(value);

//     newNode.next = head;
//     head = newNode;

//     return head;
// }

// console.log(addAtBeginning(head, 5));


// function addatend(head,value){
//     let newNode = new Node(value);
//     let current = head;
//     while(current.next !==null){
//         current=current.next;

//     }
//     current.next=newNode
//     return head;

// }
// head = addatend(head, 40);





// double linket list**********

// class Node {
//     constructor(data){
//         this.data=data;
//         this.prev=null;
//         this.next=null;
//     }
// }
// let node1=new Node(10)
// let node2=new Node(20)
// let node3=new Node(30)
// let node4=new Node(40)


// let head=node1;
 
// node1.next=node2;

// node2.prev=node1;
// node2.next=node3;
         
// node3.prev=node2;
// node3.next=node4;

// node4.prev=node3;

// function deleteone(head, value) {

//     let newNode = new Node(value);


//     if (head === null) {

//         return newNode;

//     }

//     let current = head;


//     while (current.next !== null) {
//         if(current.data==value){
//             current.prev.next = current.next;
//             current.next.prev = current.prev;
//         }

//         current = current.next;

//     }


    

//     return head;

// }
function maxElement(arr, index) {

    // Base case

    if (index === arr.length - 1) {

        return arr[index];

    }

    let maxRest = maxElement(arr, index + 1);

    if (arr[index] > maxRest) {

        return arr[index];

    } else {

        return maxRest;

    }

}

// let arr = [10, 35, 20, 50, ,  0,90,15];

// console.log(maxElement(arr, 0));


function reverse(str, index) {
    const arr=str.split("");

    if(index===str.length){
        return " ";
    }
    return reverse(str,index+1)+str[index]



}
// reverse("hello", 0);

function countdown(n){
    if(n==0){
        return 
    }
    console.log(n);

    countdown(n-1)
}
// countdown(6)

function binarySearch(arr, value) {
    let low=0;
    let high=arr.length-1;
    while(low<=high){
        let mid=Math.floor((low+high)/2);
        if(arr[mid]==value){
            return mid;
        }
        if(arr[mid]<value){
            low=mid+1;
        }else{
            high=mid-1;
        }

    }
    return -1

}

let arr = [3, 8, 12, 17, 25, 31, 40, 52, 60];

// console.log(binarySearch(arr, 52));
// let str = "javascript";
// let vowel="aeiouAEIOU"
// let count=0;
// for(let i=0;i<=str.length;i++){
//     if(vowel.includes(str[i])){
//         count++
//     }


// }
// console.log(count
// )

// let str ="hello";

// let count={};

// for(let i=0;i<str.length;i++){
//     if(count[str[i]]){
//         count[str[i]]++;
//     }else{
//        count[ str[i]]=1;
//     }
// }
// console.log(count);

class Node {
    constructor(data){
        this.data=data;
        this.next=null;

    }
}

let node1 = new Node(10);

let node2 = new Node(20);

let node3 = new Node(30);

let head = node1;

node1.next = node2;

node2.next = node3;

function printall(head){
    let current=head;
    while(current !== null){
        console.log(current.data);
        current=current.next
    }
}



function search(head, value) {
     let current=head;
    while(current !== null){
        if(current.data==value){
            return true
        }
        current=current.next
    }
    return false 

} 

function addAtBeginning(head, value) {
     let current=head;
     let newnode=new Node(value);
            newnode.next=head;
            head=newnode;

}


function addAtEnd(head, value) {
    let newNode = new Node(value);

    if (head === null) {
        return newNode;
    }

    let current = head;

    while (current.next !== null) {
        current = current.next;
    }

    current.next = newNode;

    return head;
}

function deleteNode(head, value) {
      let current =head ;
      while(current.next !== null ){
        if(current.next.data==value){
            current.next =current.next.next;
        }
        current=current.next;
      }
      return head;


}

function removeDuplicates(head) {
    let current =head;
    while (current !== null ){
        if(current.data==current.next.data){
            current.next=current.next.next;

        }
        current=current.next;
    }
    return head;

}

function maxele(arr,index){
    if(index==arr.length){
        return arr[index];
    }
    let max=maxele(arr,index+1)
    if(arr[index]>max){
        return arr[index]
    }else{
        return max;
    }
    
}

function countEven(arr, index) {
    if(index== arr.length){
        return 0;
    }

    if(arr[index]%2==0){
        return 1+countEven(arr,index+1);
    }else{
        return countEven(arr,index+1);
    }
}

function firstEven(arr, index) {
    if(index==arr.length){
        return index;
    }

    if(arr[index]%2==0){
        return index;
    }
    return firstEven(arr,index+1);

}

function reverseArray(arr, left, right) {
    if(left>=right){
        return arr;
    }
    let temp=arr[left];
    arr[left]=arr[right];
    arr[right]=temp;

    return reverseArray(arr,left+1,right-1);
    

}


function linearSearch(arr, value) {
    for(let i=0;i<arr.length ;i++){
        if(arr[i]==value){
            return i;
        }
    }

}


function binarySearch(arr, value) {
    let low=0;
    let high=arr.length-1;
    while(low<=high){ 
    let mid=Math.floor((low+high)/2);
    if(arr[mid]===value){
        return mid;
    }
    if(arr[mid]>value){
        left=mid+1;
    }else{
        right=mid-1;
    }
}
return -1

}


function frequency(str) {
    let count={};
    for(let i=0;i<str.length;i++){
        if(count[str[i]]){
            count[str[i]]++
        }else{
            count[str[i]]=1;
        }

    }

}

function firstNonRepeating(str) {
    let count = {};

    for (let i = 0; i < str.length; i++) {
        if (count[str[i]]) {
            count[str[i]]++;
        } else {
            count[str[i]] = 1;
        }
    }

    for (let i = 0; i < str.length; i++) {
        if (count[str[i]] === 1) {
            return str[i];
        }
    }

    return -1;
}

function isAnagram(str1, str2) {

    let sort1=str1.sort()
    let sort2 =str2.sort()

    for(let i=0;i<sort1.length;i++){
        if(sort1[i]!==sort2[i]){

            return false
        }
    }
    return true

}

function firstNonRepeating(str) {
    let count={}
    for(let i=0;i<str.length;i++){
        if(count[str[i]]){ 
            count[str[i]]++
        }else{
            count[str[i]]=1;
        }
    }

    for(let i=0;i<str.length ;i++){
        if(count[str[i]]==1){
            return str[i];
        }
    }

}