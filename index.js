class Node{
    constructor(value){
        this.value=value;  //the date stored in the node
        this.next=null;    //pointer to the next node
    }
}

class LinkedList {
    constructor(){
        this.head=null;  //first node
        this.length=0;   //number of nodes
    }


    //add value to the end
    append(value){
        const newNode = new Node(value);

        if(!this.head){
            this.head = newNode;
        }else{
            let current=this.head;
            while(current.next){
                current=current.next;
            }
            current.next=newNode;
        }
        this.length++;
    }

   
    //add value to the beginning
    prepend(value){
        const newNode= new Node(value);

        newNode.next = this.head;
        this.head = newNode;

        this.length++;
    }

    //length of the node
    size() {
        return this.length;
    }

    //returns the first element of the node
    head(){
        return this.head;
    }

    //returns the last element of the node 
    tail(){
        if(!this.head) return null; //if the list is empty

        let current=this.head;
        while(current.next){
            current=current.next; //move to next node 
        }
        return current; //last node
    }


    //find node by index
    at(index){
        if(index<0 || index>=this.length) return null;

        let current = this.head;
        let count = 0;

        while(count<index){
            current= current.next;
            count++;
        }
        return current;
    }

    //remove last element
    pop(){
        if(!this.head) return null;

        //if only one node exists
        if(!this.head.next){
            const removed=this.head;
            this.head=null;
            this.length--;
            return removed;
        }
        
        //otherwise find second to last
        let current=this.head;
        while(current.next.next){
            current=current.next;
        }

        const removed = current.next;
        current.next=null;
        this.length--;
        return removed;
    }

    //check if a value exist
    contains(value){
        let current=this.head;

        while(current){
            if(current.value === value) return true;
            current=current.next;
        }
        return false;
    }

    //returns the index of the node
    find(value){
        let current= this.head;
        let index= 0;

        while(current){
            if (current.value === value){
                return index;
            }
            current=current.next;
            index++;
        }
        return -1;
    }

    //convert list to string
    toString(){
        let current=this.head;
        let result= "";

        while(current){
            result+=`(${current.value}) ->`;
            current=current.next;
        }
        return result +"null";
    }

    //remove at the given index 
    removeAt(index){
        if(index<0 || index>=this.length) return null;

        let current = this.head;
        let count = 0;

        while(count<index){
            current= current.next;
            count++;
        }
        return current;
    }
}