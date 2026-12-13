
//ceily green
public class DoubleDoubleLL {

	protected class ListNode{
		double data;
		ListNode link;
		ListNode prevLink;
		
		public ListNode(double aData, ListNode aLink, ListNode aPrevLink) {
			data = aData;
			link = aLink;
			prevLink = aPrevLink;
				
		}
		
	}
	
	protected ListNode head;
	protected ListNode current;
	protected ListNode previous;
	

	public DoubleDoubleLL() {
		head = current = previous = null;

	}
	
	public void gotoNext() {
		if(current==null) 
			return;
		previous = current;
		current = current.link;
		
	}
	
	public void gotoPrev() {
		if(current==null) 
			return;
		current = current.prevLink;
	}
	public void reset() {
		current=head;
		previous=null;
	}
	public void gotoEnd() {
		ListNode temp = head;
		while(temp.link!=null) {
			temp=temp.link;
		}
		current = temp;
		//set prev
		previous = temp.prevLink;		
		
		}
	
	public boolean hasMore() {
		return current !=null;
	}
	
	public double getCurrent() {
		if(current == null) 
			return 0;
		return current.data;
		
	}
	
	public void setCurrent(double aData) {
		if(current == null)
			return;
		current.data = aData;
	}
	
	//**important**//
	public void add(double aData) {
		ListNode newNode = new ListNode(aData, null, null);
		if(head==null) {
			head = current = newNode;
			return;
		}
		ListNode temp = head;
		while(temp.link!=null) { 
			temp=temp.link;
		}
		//temp is at end of list
		newNode.prevLink = temp;
		temp.link = newNode;
	}
	
	public void addAfterCurrent(double aData) {
		ListNode newNode = new ListNode(aData,null,null);
		if(current == null)
			return;
		
		current.link = newNode;
		newNode.prevLink = current;
		
		
	}
	
	public void remove(double aData) {
		ListNode temp = head;
		while(temp!=null) {
			if(temp.data == aData) {
				//checks if there is prev link
				if(temp.prevLink!=null) {
					//new link for prev's link = temp.link
					temp.prevLink.link=temp.link;
				}
				else {
					//if there is no prevlink
					//head=one forward
					head=temp.link;
				}
				if(temp.link!=null) {
				temp.link.prevLink=temp.prevLink;
				}
			}
			temp=temp.link;
		}
	}
	
	public void removeCurrent() { //current.prev.link = current.link 
		//& current.link.previous = current.previous 
		// & current = current.link
		if(current == null)
			return;
		if(current == head) {
			head = head.link;
			current = head;
			if(current!=null) {
				current.prevLink=null;
			}
		}
		else {
			current.prevLink.link=current.link;
			//check if next exists
			if(current.link!=null) {
				current.link.prevLink=current.prevLink;
			}
			current=current.link;
		}

	}
	
	public void print() {
		ListNode temp = head;
		while(temp != null) {
			System.out.println(temp.data);
			temp=temp.link;
		}
	}
	
	//works
	public boolean contains(double aData) {
		ListNode temp = head;
		
		while(temp!=null) {
			if(temp.data == aData) {
				return true;
				
			}
			temp=temp.link;
			
		}
		return false;

		
	}
	
}
