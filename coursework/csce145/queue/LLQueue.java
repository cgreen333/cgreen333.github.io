//ceily green

//uses Queue interface, so keyword implements
public class LLQueue <T> implements QueueI<T>{

	protected class ListNode{
		T data;
		ListNode link;
		public ListNode(T aData, ListNode aLink) {
			data = aData;
			link = aLink;
		}
	}
	
	protected ListNode head;
	protected ListNode tail;
	
	//def constructor
	public LLQueue() {
		head=tail=null;
	}
	
	//enqueue method
	public void enqueue(T aData) {
		ListNode newNode = new ListNode(aData, null);
		if(head==null) {
			//if queue is empty
			head=tail=newNode;
			return;
		}
		//queue is not empty
		tail.link=newNode;//add to end of list
		tail=tail.link;//tail assigned to newNode
	}
	
	//dequeue method
	public T dequeue() {
		//if list is empty return nothing
		if(head==null)
			return null;
		//not empty if here
		T ret = head.data;//ret is data being returned
		head=head.link;//move head to next after retrieving data
		return ret;
		
	}
	
	//peek method
	public T peek() {
		//returns null if empty list
		if(head==null)
			return null;
		//return head data
		return head.data;
	}
	
	//print method
	public void print() {
		//starts at head, prints data for each node until null
		for(ListNode temp = head; temp!=null; temp=temp.link)
			System.out.println(temp.data);
	}
	
	public boolean hasNext() {
		return head!=null;
	}
	
	
}
