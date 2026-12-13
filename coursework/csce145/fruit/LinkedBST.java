//ceily green


public class LinkedBST <T extends Comparable<T>> {
	//each node
	protected class Node{
		T data;
		Node leftChild;
		Node rightChild;
		public Node(T aData) {
			data = aData;
			leftChild=rightChild=null;
		}
	}
	
	//create root node
	protected Node root;
	public LinkedBST() {
		root=null;
	}
	
	//add new node
	//start from root, recursively go left & right until null(leaf) is found
	//replace null(leaf) reference w/ new node 
	public void add(T aData) {
		//if tree is empty
		if(root==null)
			root=new Node(aData);
		else
			add(root, aData);
	}
	//recursive method used by add()
	//currNode is the current node in the tree
	protected Node add(Node currNode, T aData) {
		if(currNode==null)//leaf(null)
			currNode=new Node(aData);
		else if(aData.compareTo(currNode.data)<0)//if aData is <0 it is smaller than currNode
			currNode.leftChild=add(currNode.leftChild,aData);//recursively call add using the leftChild from currNode and aData
		else if(aData.compareTo(currNode.data)>0)//go right
			currNode.rightChild=add(currNode.rightChild,aData);//recursively call add using the rightChild from currNode and aData
		return currNode;
	}
	
	public void remove(T aData) {
		root=remove(root,aData);
	}
	
	protected Node remove(Node currNode, T aData) {
		//Search
		if(currNode==null)
			return null;//data not found
		if(aData.compareTo(currNode.data)<0)//aData<currNode, go left
			currNode.leftChild=remove(currNode.leftChild,aData);
		else if(aData.compareTo(currNode.data)>0)//go right
			currNode.rightChild=remove(currNode.rightChild,aData);
		else{//found data

			//Case 0: found node has no children & 1/2 case 1
			if(currNode.rightChild==null)
				return currNode.leftChild;
			if(currNode.leftChild==null)//Other part of case 1
				return currNode.rightChild;
			//if we reach here case2
			Node temp =findMinInTree(currNode.rightChild);//temp value, calls find min for rightsubtree of currNode
			currNode.data = temp.data;
			currNode.rightChild = remove(currNode.rightChild,temp.data);//removes the duplicate
			
		}
		return currNode;
			
		
	}
	protected Node findMinInTree(Node currNode) {
		if(currNode==null)
			return null;
		if(currNode.leftChild==null)//no more left children
			return currNode;//curNode is smallest value
		else//if not keep going left
			return findMinInTree(currNode.leftChild);
	}
	//to print, you must traverse, not straight like linear structures
	public void printPreorder() {
		printPreorder(root);
	}
	protected void printPreorder(Node currNode) {
		if(currNode==null)
			return;
		System.out.println(currNode.data);//PROCESS
		printPreorder(currNode.leftChild);//recursive call left until it reaches currNode==null, then go to preorder.right
		printPreorder(currNode.rightChild);//recursive call right until reaches currNode==null
	}
	
	
	
	public boolean search(T aData) {
		return search(root,aData);
	}
	public boolean search(Node currNode, T aData) {
		if(currNode==null)//leaf
			return false;
		if(aData.compareTo(currNode.data)==0)//data found
			return true;
		else if(aData.compareTo(currNode.data)<0)//if data is < currNode
			return search(currNode.leftChild, aData);
		else//if aData is > currNode.data
			return search(currNode.rightChild, aData);
		
	}
	
	
	
	public void printInOrder() {
		printInOrder(root);
	}
	
	protected void printInOrder(Node currNode) {
		if(currNode==null)
			return;
		printInOrder(currNode.leftChild);//recusrive call left until reaches null then print
		System.out.println(currNode.data);
		printInOrder(currNode.rightChild);//recursive call right 
	}
	
	public void printPostOrder() {
		printPostOrder(root);
	}
	
	protected void printPostOrder(Node currNode) {
		if(currNode==null)
			return;
		printPostOrder(currNode.leftChild);
		printPostOrder(currNode.rightChild);
		System.out.println(currNode.data);
	}
	
	
	
}
