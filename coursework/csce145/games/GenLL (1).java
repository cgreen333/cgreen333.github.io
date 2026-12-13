//ceily green
public class GenLL <T>{
	
	protected class ListNode{
		T data;
		ListNode link;
		public ListNode(T aData, ListNode aLink) {
			data = aData;
			link = aLink;
		}
	}
	protected ListNode head;
	protected ListNode current;
	protected ListNode previous; //previous.link == current
	protected int size;
	
	public GenLL() {
		head = current = previous = null;
		this.size=0;
	}
	
	public void add(T aData) {//adds to end of linked list
		
		ListNode newNode = new ListNode(aData, null);
		if(head == null) {//empty list
			head = current= newNode;//if list is empty, set first and current to the newnode
			this.size =1;
			return;
		}
		ListNode temp = head;
		while(temp.link != null) 
			temp = temp.link;
		
		//now temp is last node
		temp.link = newNode;
		this.size++;
		
		
	}
	public void print() {
		/*ListNode temp = head;
		while(temp != null) {
			System.out.println(temp.data);
			temp=temp.link;
		}*/
		for(ListNode temp=head; temp!=null; temp=temp.link) 
			System.out.println(temp.data);
		
	}
	
	public T getCurrent() {
		if(current == null)
			return null;
		return current.data;
		
	}
	public void setCurrent(T aData) {
		if(current != null)
			current.data = aData;
	}
	
	public void gotoNext() {
		if(current == null)
			return;
		previous = current;
		current = current.link;//sets current to 1 ahead
		
	}
	
	public void reset() {
		current = head;
		previous = null;
	}
	public boolean hasMore() {
		return current != null;
	}
	
	public void addAfterCurrent(T aData) {
		if(current == null)
			return;
		ListNode newNode = new ListNode(aData, current.link);
		current.link = newNode;
		this.size++;
	
	}
	
	public void removeCurrent() {
		if(current == null)
			return;
		if(current == head) {
			head = head.link;
			current = head;
		}
		else {
			previous.link = current.link;
			current = current.link;
		}
		this.size--;
			
	}
	
	public int getSize() {
		return this.size;
	}
	
	
	
	public T getAt(int index) {
		if(index<0 || index>= this.size)
			return null;
		ListNode temp = head;
		for(int i=0;i<index;i++)
			temp=temp.link;
		return temp.data;
	}
	
	public void setAt(int index, T aData) {
		if(index<0 || index>=this.size || aData == null)
			return;
		ListNode temp = head;
		for(int i=0;i<index;i++)
			temp = temp.link;
		temp.data = aData;
	}
	
	public void showList() {
		//temp node starts at head
		//as long as node is not empty
		//node moves to its link
		for(ListNode temp = head; temp!=null;temp=temp.link)
			System.out.println(temp.data);
	}
	
	public boolean contains(T game) {
		boolean check = false;
		for(ListNode temp = head; temp!=null; temp=temp.link) {
			if(temp.data.equals(game)){
					check = true;
					return check;
			}
			
		}
		return check;
	}

	
	
}
